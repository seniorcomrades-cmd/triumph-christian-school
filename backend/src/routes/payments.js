import { eq } from 'drizzle-orm';
import { db } from '../db/index.js';
import { donations } from '../db/schema.js';
import { sendSchoolMail } from '../services/mail.js';
export async function paymentRoutes(app) {
    // Generate Flutterwave Hosted Payment Link
    app.post('/api/giving/checkout/:reference', async (req, reply) => {
        const { reference } = req.params;
        const [pledge] = await db
            .select()
            .from(donations)
            .where(eq(donations.paymentReference, reference))
            .limit(1);
        if (!pledge)
            return reply.status(404).send({ error: 'Payment reference not found' });
        const flwRes = await fetch('https://api.flutterwave.com/v3/payments', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${process.env.FLW_SECRET_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                tx_ref: pledge.paymentReference,
                amount: Number(pledge.amount),
                currency: pledge.currency,
                payment_options: pledge.currency === 'UGX' ? 'mobilemoneyuganda,card' : 'card,account',
                redirect_url: `${process.env.FRONTEND_URL}/giving?status=completed&ref=${pledge.paymentReference}`,
                customer: {
                    email: pledge.donorEmail,
                    name: pledge.donorName,
                },
                customizations: {
                    title: 'Triumph Christian School Uganda',
                    description: `Contribution: ${pledge.purpose.replace('_', ' ')}`,
                    logo: `${process.env.FRONTEND_URL}/images/logo.png`,
                },
            }),
        });
        const data = await flwRes.json();
        if (data.status !== 'success') {
            return reply.status(502).send({ error: 'Unable to initialize payment gateway' });
        }
        return { checkoutUrl: data.data.link };
    });
    // Flutterwave Webhook (Verifies & Marks Payment Complete)
    app.post('/api/webhooks/flutterwave', async (req, reply) => {
        const signature = req.headers['verif-hash'];
        if (!signature || signature !== process.env.FLW_WEBHOOK_HASH) {
            return reply.status(401).send({ error: 'Invalid webhook signature' });
        }
        const payload = req.body;
        if (payload?.event === 'charge.completed' && payload?.data?.status === 'successful') {
            const txRef = payload.data.tx_ref;
            const [updated] = await db
                .update(donations)
                .set({ paymentStatus: 'paid' })
                .where(eq(donations.paymentReference, txRef))
                .returning();
            if (updated) {
                await sendSchoolMail({
                    fromAlias: 'director@triumphchristianschool.org',
                    to: updated.donorEmail,
                    cc: 'director@triumphchristianschool.org',
                    subject: `Official Receipt (${updated.paymentReference}) — Triumph Christian School`,
                    html: `<p>Dear <strong>${updated.donorName}</strong>,</p>
                 <p>Thank you for your generous contribution of <strong>${updated.currency} ${Number(updated.amount).toLocaleString()}</strong> toward <strong>${updated.purpose.replace('_', ' ')}</strong>.</p>
                 <p>Receipt Reference: <strong>${updated.paymentReference}</strong></p>
                 <p>May God bless you for partnering with Triumph Christian School.</p>`,
                });
            }
        }
        return { received: true };
    });
}
//# sourceMappingURL=payments.js.map