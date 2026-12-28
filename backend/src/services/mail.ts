import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.zoho.com',
  port: Number(process.env.SMTP_PORT) || 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendSchoolMail(opts: {
  fromAlias: string;
  to: string;
  cc?: string;
  subject: string;
  html: string;
}) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) return;

  await transporter.sendMail({
    from: `"Triumph Christian School" <${opts.fromAlias}>`,
    to: opts.to,
    cc: opts.cc,
    subject: opts.subject,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #dbeafe; border-radius: 8px; overflow: hidden;">
        <header style="background: #0B2545; color: #ffffff; padding: 20px; border-bottom: 4px solid #F97316;">
          <h2 style="margin: 0;">Triumph Christian School • Uganda</h2>
          <p style="margin: 4px 0 0; font-size: 12px; color: #fdba74;">Faith • Excellence • Uganda UNEB Curriculum</p>
        </header>
        <main style="padding: 24px; color: #1e293b; line-height: 1.6;">
          ${opts.html}
        </main>
        <footer style="background: #EFF6FF; padding: 14px 20px; font-size: 12px; color: #475569;">
          Director: Luke Muhwezi | Headteacher: Kuarimpa Prosy<br/>
          Email: info@triumphchristianschool.org
        </footer>
      </div>
    `,
  });
}