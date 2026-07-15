import { Lead } from '@prisma/client';

// Triggers the n8n webhook when a new lead is created.
// n8n can chain additional workflows: CRM sync, email sequences, calendar booking, etc.
// This is fire-and-forget — failures are logged but never throw.
export const triggerN8nWebhook = async (lead: Lead): Promise<void> => {
  const webhookUrl = process.env.N8N_WEBHOOK_URL;

  if (!webhookUrl) {
    console.warn('[n8n] N8N_WEBHOOK_URL not set — skipping webhook');
    return;
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: 'lead.created',
        timestamp: new Date().toISOString(),
        lead: {
          id: lead.id,
          name: lead.name,
          email: lead.email,
          company: lead.company,
          website: lead.website,
          budget: lead.budget,
          country: lead.country,
          serviceInterest: lead.serviceInterest,
          message: lead.message,
        },
      }),
      signal: AbortSignal.timeout(5000), // 5s timeout — don't block the main flow
    });

    if (res.ok) {
      console.log(`[n8n] Webhook triggered for lead ${lead.id}`);
    } else {
      console.warn(`[n8n] Webhook returned ${res.status} for lead ${lead.id}`);
    }
  } catch (err) {
    console.error('[n8n] Webhook error (non-fatal):', (err as Error).message);
  }
};
