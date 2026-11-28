/**
 * Universal Lead Submission Action
 * Dispatches enquiries directly to FormSubmit.co for propsmartrealty@gmail.com
 * with /api/leads edge proxy fallback if direct browser delivery fails.
 * Supports both FormData (standard forms) and plain JavaScript objects (AiChatWidget).
 */

const TARGET_EMAIL = 'propsmartrealty@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${TARGET_EMAIL}`;

export interface LeadSubmissionPayload {
  name: string;
  email?: string;
  phone: string;
  configuration?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  [key: string]: unknown;
}

function isFormSubmitSuccess(body: unknown): boolean {
  if (!body || typeof body !== 'object') return true;
  const record = body as Record<string, unknown>;
  return record.success !== false && record.success !== 'false';
}

function extractRawData(firstArg: unknown, secondArg?: FormData): LeadSubmissionPayload {
  const sourceForm =
    secondArg instanceof FormData ? secondArg : firstArg instanceof FormData ? firstArg : null;

  if (sourceForm) {
    return {
      name: ((sourceForm.get('name') as string) || '').trim(),
      email: ((sourceForm.get('email') as string) || '').trim(),
      phone: ((sourceForm.get('phone') as string) || '').trim(),
      configuration: ((sourceForm.get('configuration') as string) || 'Undecided').trim(),
      utmSource: ((sourceForm.get('utm_source') as string) || '').trim() || undefined,
      utmMedium: ((sourceForm.get('utm_medium') as string) || '').trim() || undefined,
      utmCampaign: ((sourceForm.get('utm_campaign') as string) || '').trim() || undefined,
    };
  }

  if (typeof firstArg === 'object' && firstArg !== null) {
    const obj = firstArg as Record<string, unknown>;
    return {
      name: String(obj.name || '').trim(),
      email: String(obj.email || '').trim(),
      phone: String(obj.phone || '').trim(),
      configuration: String(obj.configuration || 'Undecided').trim(),
      utmSource: (obj.utmSource || obj.utm_source) ? String(obj.utmSource || obj.utm_source).trim() : undefined,
      utmMedium: (obj.utmMedium || obj.utm_medium) ? String(obj.utmMedium || obj.utm_medium).trim() : undefined,
      utmCampaign: (obj.utmCampaign || obj.utm_campaign) ? String(obj.utmCampaign || obj.utm_campaign).trim() : undefined,
    };
  }

  return { name: '', email: '', phone: '', configuration: 'Undecided' };
}

export async function submitLead(
  firstArg: unknown,
  secondArg?: FormData
): Promise<{ success: boolean; leadId?: string; message: string }> {
  try {
    const rawData = extractRawData(firstArg, secondArg);

    if (!rawData.name || !rawData.phone) {
      return {
        success: false,
        message: 'Please enter both your name and phone number.',
      };
    }

    // Capture URL UTM params in browser if missing
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (!rawData.utmSource && params.get('utm_source')) rawData.utmSource = params.get('utm_source')!;
      if (!rawData.utmMedium && params.get('utm_medium')) rawData.utmMedium = params.get('utm_medium')!;
      if (!rawData.utmCampaign && params.get('utm_campaign')) rawData.utmCampaign = params.get('utm_campaign')!;
    }

    const leadRefId = 'KRV-' + Math.random().toString(36).substring(2, 8).toUpperCase();

    const formSubmitPayload = {
      name: rawData.name,
      phone: rawData.phone,
      email: rawData.email || 'Not provided',
      configuration: rawData.configuration || 'Undecided',
      project: 'K Raheja Vistas Mahalunge (Baner Annexe, Pune)',
      reference_id: leadRefId,
      submission_time: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      utm_source: rawData.utmSource || 'Direct',
      utm_medium: rawData.utmMedium || 'Website',
      utm_campaign: rawData.utmCampaign || 'Organic',
      _subject: `🔔 New VIP Lead: ${rawData.name} (${rawData.configuration || 'Deck Residence'}) - K Raheja Vistas`,
      _template: 'table',
      _captcha: 'false',
      _replyto: rawData.email || TARGET_EMAIL,
    };

    // Primary Submission: Direct Browser-to-FormSubmit POST
    let primarySucceeded = false;
    try {
      const fsRes = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formSubmitPayload),
      });
      const fsJson = await fsRes.json().catch(() => null);
      if (fsRes.ok && isFormSubmitSuccess(fsJson)) {
        primarySucceeded = true;
      } else {
        console.warn('[FormSubmit direct] Non-OK response, falling back to /api/leads:', fsRes.status);
      }
    } catch (fsError) {
      console.warn('[FormSubmit direct] Falling back to edge handler:', fsError);
    }

    // Secondary Edge Fallback: Cloudflare Pages /api/leads proxy (only if primary did not succeed)
    let fallbackSucceeded = false;
    if (!primarySucceeded) {
      try {
        const edgeRes = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(rawData),
        });
        const edgeJson = await edgeRes.json().catch(() => null);
        if (edgeRes.ok && (!edgeJson || edgeJson.success !== false)) {
          fallbackSucceeded = true;
        }
      } catch (edgeError) {
        console.warn('[Edge fallback] /api/leads request failed:', edgeError);
      }
    }

    if (!primarySucceeded && !fallbackSucceeded) {
      return {
        success: false,
        message: 'Unable to submit online right now. Please call or WhatsApp +91 77440 09295.',
      };
    }

    return {
      success: true,
      leadId: leadRefId,
      message: 'Thank you for registering. Our luxury property advisor will connect with you shortly.',
    };
  } catch {
    return {
      success: false,
      message: 'Unable to submit enquiry right now. Please call or WhatsApp +91 77440 09295.',
    };
  }
}
