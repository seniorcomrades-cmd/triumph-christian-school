import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import cookie from '@fastify/cookie';
import multipart from '@fastify/multipart';
import 'dotenv/config';
import { db } from './db/index.js';
import * as schema from './db/schema.js';
import { eq, desc, sql } from 'drizzle-orm';
import { z } from 'zod';
import path from 'node:path';
import fs from 'node:fs';
import { pipeline } from 'node:stream/promises';
import argon2 from 'argon2';
import { paymentRoutes } from './routes/payments.js';
import { sendSchoolMail } from './services/mail.js';

const { donations, studentAdmissions, recruitmentApplications, users } = schema;

const app = Fastify({ logger: true });
await app.register(cors, {
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'https://triumph-christian-school.seniorcomrades.workers.dev', 'https://triumph-christian-school.onrender.com'],
  credentials: true,
});

await app.register(cookie);
await app.register(jwt, {
  secret: process.env.JWT_SECRET || 'triumph-dev-secret-change-me',
  cookie: { cookieName: 'tcs_token', signed: false },
});
await app.register(multipart, {
  limits: { fileSize: 10 * 1024 * 1024 },
});
await app.register(paymentRoutes);

function makeReferenceCode(prefix: string): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${year}-${rand}`;
}

async function requireStaff(req: any, reply: any) {
  try {
    await req.jwtVerify();
    if (!req.user || (req.user.role !== 'staff' && req.user.role !== 'admin')) {
      return reply.status(403).send({ message: 'Staff only' });
    }
  } catch {
    return reply.status(401).send({ message: 'Login required' });
  }
}

app.get('/api/health', async () => {
  return { ok: true, message: 'Triumph backend is running' };
});

// --- Upload ---
app.post('/api/upload', async (req, reply) => {
  const file = await req.file();
  if (!file) return reply.status(400).send({ message: 'No file uploaded' });
  const uploadDir = path.join(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
  const safeName = `${Date.now()}-${file.filename.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
  await pipeline(file.file, fs.createWriteStream(path.join(uploadDir, safeName)));
  return { fileUrl: `/uploads/${safeName}` };
});

// --- Staff Login ---
app.post('/api/auth/setup', async (req, reply) => {
  await db.execute(sql`CREATE TABLE IF NOT EXISTS users (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL, email text NOT NULL UNIQUE, password_hash text NOT NULL, role text NOT NULL DEFAULT 'staff', created_at timestamp DEFAULT now())`);
  await db.execute(sql`ALTER TABLE users ALTER COLUMN id SET DEFAULT gen_random_uuid()`);
  const existing = await db.select().from(schema.users).limit(1);
  if (existing.length > 0) return reply.code(403).send({ message: 'Setup already done' });
  const passwordHash = await argon2.hash('Triumph2026!');
  await db.insert(schema.users).values({ name: 'Director', email: 'director@triumphchristianschool.org', passwordHash, role: 'admin' });
  return { message: 'Director created. Login now.' };
});
app.post('/api/auth/login', async (req, reply) => {
  const { email, password } = req.body as any;
  const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  if (!user) return reply.status(401).send({ message: 'Invalid email or password' });
  const ok = await argon2.verify(user.passwordHash, password);
  if (!ok) return reply.status(401).send({ message: 'Invalid email or password' });
  const token = await reply.jwtSign({ id: user.id, email: user.email, role: user.role, fullName: user.name });
  reply.setCookie('tcs_token', token, {
  path: '/',
  httpOnly: true,
  secure: true,
  sameSite: 'none',
  maxAge: 60 * 60 * 24 * 7
})
    return { token };
}
);


// --- SITE CONTENT / FEES CMS ---
app.get('/api/content/fees', async () => {
  await db.execute(sql`CREATE TABLE IF NOT EXISTS site_content (key text PRIMARY KEY, title text, content jsonb NOT NULL DEFAULT '{}', updated_at timestamp DEFAULT now())`);
  const rows: any = await db.execute(sql`SELECT content FROM site_content WHERE key='fees'`);
  return rows[0]?.content || { registrationFee: 50000, rows: [], note: "" };
});

app.put('/api/content/fees', { preHandler: requireStaff }, async (req, reply) => {
  const content = req.body as any;
  await db.execute(sql`CREATE TABLE IF NOT EXISTS site_content (key text PRIMARY KEY, title text, content jsonb NOT NULL DEFAULT '{}', updated_at timestamp DEFAULT now())`);
  await db.execute(sql`INSERT INTO site_content (key, title, content, updated_at) VALUES ('fees','School Fees', ${JSON.stringify(content)}::jsonb, NOW()) ON CONFLICT (key) DO UPDATE SET content = EXCLUDED.content, updated_at = NOW()`);
  return content;
});

// --- Admissions ---
app.post('/api/admissions', async (req, reply) => {
  const body = req.body as any;
  try {
    const referenceCode = makeReferenceCode('TCS-ADM');
    const [row] = await db.insert(studentAdmissions).values({
      referenceCode,
      studentFirstName: body.studentFirstName,
      studentLastName: body.studentLastName,
      dateOfBirth: body.dateOfBirth,
      gender: body.gender,
      applyingForClass: body.applyingForClass,
      applicantOrigin: body.applicantOrigin,
      previousSchool: body.previousSchool ?? null,
      guardianName: body.guardianName,
      guardianPhone: body.guardianPhone,
      guardianEmail: body.guardianEmail,
      needsSponsorship: body.needsSponsorship ?? false,
      documentUrl: body.documentUrl ?? null,
    }).returning();
    if (!row) throw new Error('Insert failed');

    // 1. Email to school / director
    await sendSchoolMail({
      fromAlias: 'director@triumphchristianschool.org',
      to: 'director@triumphchristianschool.org',
      subject: `New Admission: ${row.studentFirstName} ${row.studentLastName} (${referenceCode})`,
      html: `<p>New admission from <strong>${row.guardianName}</strong> for <strong>${row.studentFirstName} ${row.studentLastName}</strong> — Class ${row.applyingForClass}. Ref: ${referenceCode}</p>`,
    });

    // 2. Email to guardian - YOUR SNIPPET, FIXED TO USE row
    await sendSchoolMail({
      fromAlias: 'admissions@triumphchristianschool.org',
      to: row.guardianEmail,
      cc: 'headteacher@triumphchristianschool.org',
      subject: `Admission Application Received (${row.referenceCode})`,
      html: `<p>Dear <strong>${row.guardianName}</strong>,</p>
             <p>We have received the admission application for <strong>${row.studentFirstName} ${row.studentLastName}</strong> (${row.applyingForClass}).</p>
             <p>Your Reference Code is <strong>${row.referenceCode}</strong>. Headteacher Kuarimpa Prosy and our Admissions Office will contact you shortly.</p>`,
    });

    return { referenceCode: row.referenceCode, id: row.id };
  } catch (err: any) {
    req.log.error(err);
    return reply.status(400).send({ message: err.message || 'Admission failed' });
  }
});

// --- Recruitment ---
app.post('/api/recruitment', async (req, reply) => {
  const body = req.body as any;
  try {
    const [row] = await db.insert(recruitmentApplications).values({
      type: body.type,
      fullName: body.fullName,
      email: body.email,
      phone: body.phone,
      country: body.country,
      specialization: body.specialization,
      availabilityStart: body.availabilityStart,
      motivation: body.motivation,
      cvUrl: body.cvUrl ?? null,
    }).returning();
    if (!row) throw new Error('Insert failed');
    return { ok: true, id: row.id };
  } catch (err: any) {
    req.log.error(err);
    return reply.status(400).send({ message: err.message || 'Recruitment failed' });
  }
});

// --- Giving ---
app.post('/api/giving', async (req, reply) => {
  const body = req.body as any;
  try {
    const paymentReference = makeReferenceCode('TCS-GIVE');
    const [row] = await db.insert(donations).values({
      paymentReference,
      donorName: body.donorName,
      donorEmail: body.donorEmail,
      purpose: body.purpose,
      currency: body.currency || 'UGX',
      amount: String(body.amount),
      paymentStatus: 'pending',
    }).returning();
    if (!row) throw new Error('Insert failed');
    return { paymentReference: row.paymentReference, id: row.id };
  } catch (err: any) {
    req.log.error(err);
    return reply.status(400).send({ message: err.message || 'Giving failed' });
  }
});

// --- Admin: View All ---
app.get('/api/admin/admissions', { preHandler: [requireStaff] }, async () => {
  return db.select().from(studentAdmissions).orderBy(desc(studentAdmissions.createdAt));
});
app.get('/api/admin/recruitment', { preHandler: [requireStaff] }, async () => {
  return db.select().from(recruitmentApplications).orderBy(desc(recruitmentApplications.createdAt));
});
app.get('/api/admin/donations', { preHandler: [requireStaff] }, async () => {
  return db.select().from(donations).orderBy(desc(donations.createdAt));
});

// --- Admin: Update Application Status ---
const statusUpdateSchema = z.object({
  status: z.enum(['pending', 'under_review', 'interview_scheduled', 'accepted', 'rejected']),
});

app.patch(
  '/api/admin/admissions/:id/status',
  { preHandler: [requireStaff] },
  async (req: any, reply: any) => {
    const parsed = statusUpdateSchema.parse(req.body);
    const [updated] = await db
      .update(studentAdmissions)
      .set({ status: parsed.status })
      .where(eq(studentAdmissions.id, Number(req.params.id)))
      .returning();
    if (!updated) return reply.status(404).send({ message: 'Not found' });
    return updated;
  }
);

app.patch(
  '/api/admin/recruitment/:id/status',
  { preHandler: [requireStaff] },
  async (req: any, reply: any) => {
    const parsed = statusUpdateSchema.parse(req.body);
    const [updated] = await db
      .update(recruitmentApplications)
      .set({ status: parsed.status })
      .where(eq(recruitmentApplications.id, Number(req.params.id)))
      .returning();
    if (!updated) return reply.status(404).send({ message: 'Not found' });
    return updated;
  }
);

// --- Staff Logout ---
app.post('/api/auth/logout', async (_req, reply) => {
  reply.clearCookie('tcs_token', { path: '/' });
  return { ok: true };
});

// --- Start ---
const PORT = Number(process.env.PORT || 4000);
await app.listen({ port: PORT, host: '0.0.0.0' });
console.log(`Backend running on http://localhost:${PORT}`);
