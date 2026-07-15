// Sends a Slack Block Kit message when a hot lead (score >= 80) is created.

interface SlackField {
  type: string;
  text: string;
}

interface SlackBlock {
  type: string;
  text?: { type: string; text: string };
  fields?: SlackField[];
}

interface SlackPayload {
  blocks: SlackBlock[];
}

export const sendSlackAlert = async (
  lead: {
    name: string;
    email: string;
    company: string;
    serviceInterest: string;
    budget: string;
    country: string;
  },
  score: number,
  aiSummary: string,
  recommendedService: string
): Promise<void> => {
  const webhookUrl = process.env.SLACK_WEBHOOK_URL;

  if (!webhookUrl) {
    console.warn('[Slack] SLACK_WEBHOOK_URL not set — skipping notification');
    return;
  }

  const scoreEmoji = score >= 90 ? '🔥' : '⚡';
  const urgencyLabel = score >= 90 ? 'Critical — respond within 1 hour' : 'High — respond today';

  const payload: SlackPayload = {
    blocks: [
      {
        type: 'header',
        text: {
          type: 'plain_text',
          text: `${scoreEmoji} Hot Lead — Score ${score}/100`,
        },
      },
      {
        type: 'section',
        fields: [
          { type: 'mrkdwn', text: `*Name*\n${lead.name}` },
          { type: 'mrkdwn', text: `*Company*\n${lead.company}` },
          { type: 'mrkdwn', text: `*Email*\n${lead.email}` },
          { type: 'mrkdwn', text: `*Budget*\n${lead.budget}` },
          { type: 'mrkdwn', text: `*Service Interest*\n${lead.serviceInterest}` },
          { type: 'mrkdwn', text: `*Country*\n${lead.country}` },
        ],
      },
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*Recommended Service:* ${recommendedService}\n\n*AI Summary:* ${aiSummary}`,
        },
      },
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `⏱ *Action Required:* ${urgencyLabel}`,
        },
      },
    ],
  };

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(5000),
    });

    if (res.ok) {
      console.log(`[Slack] Hot lead alert sent for ${lead.email} (score: ${score})`);
    } else {
      console.warn(`[Slack] Notification returned ${res.status}`);
    }
  } catch (err) {
    console.error('[Slack] Notification error (non-fatal):', (err as Error).message);
  }
};
