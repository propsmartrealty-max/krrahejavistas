/**
 * Universal Lead Submission Action
 * Dispatches enquiries directly to FormSubmit.co for propsmartrealty@gmail.com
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
  [key: string]: any;
}

export async function submitLead(
  firstArg: unknown,
  secondArg?: FormData
): Promise<{ success: boolean; leadId?: string; message: string }> {
  try {
    let rawData: LeadSubmissionPayload;

    if (secondArg instanceof FormData) {
      // Called via submitLead(null, formData)
      rawData = {
        name: (secondArg.get('name') as string) || '',
        email: (secondArg.get('email') as string) || '',
        phone: (secondArg.get('phone') as string) || '',
        configuration: (secondArg.get('configuration') as string) || 'Undecided',
        utmSource: (secondArg.get('utm_source') as string) || undefined,
        utmMedium: (secondArg.get('utm_medium') as string) || undefined,
        utmCampaign: (secondArg.get('utm_campaign') as string) || undefined,
      };
    } else if (firstArg instanceof FormData) {
      // Called via submitLead(formData)
      rawData = {
        name: (firstArg.get('name') as string) || '',
        email: (firstArg.get('email') as string) || '',
        phone: (firstArg.get('phone') as string) || '',
        configuration: (firstArg.get('configuration') as string) || 'Undecided',
        utmSource: (firstArg.get('utm_source') as string) || undefined,
        utmMedium: (firstArg.get('utm_medium') as string) || undefined,
        utmCampaign: (firstArg.get('utm_campaign') as string) || undefined,
      };
    } else if (typeof firstArg === 'object' && firstArg !== null) {
      // Called via submitLead({ name, phone, email, configuration, ... })
      const obj = firstArg as Record<string, any>;
      rawData = {
        name: obj.name || '',
        email: obj.email || '',
        phone: obj.phone || '',
        configuration: obj.configuration || 'Undecided',
        utmSource: obj.utmSource || obj.utm_source || undefined,
        utmMedium: obj.utmMedium || obj.utm_medium || undefined,
        utmCampaign: obj.utmCampaign || obj.utm_campaign || undefined,
      };
    } else {
      rawData = {
        name: '',
        email: '',
        phone: '',
        configuration: 'Undecided',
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

    // Prepare FormSubmit formatted payload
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
      _subject: `🔔 New VIP Lead: ${rawData.name || 'Enquiry'} (${rawData.configuration || 'Deck Residence'}) - K Raheja Vistas`,
      _template: 'table',
      _captcha: 'false',
      _replyto: rawData.email || TARGET_EMAIL,
    };

    // Primary Submission: Direct Browser-to-FormSubmit POST
    try {
      await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(formSubmitPayload),
      });
    } catch (fsError) {
      console.warn('[FormSubmit direct] Falling back to edge handler:', fsError);
    }

    // Secondary Edge Backup: Cloudflare Pages /api/leads proxy
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rawData),
      });
    } catch (edgeError) {
      // Graceful offline fallback
    }

    return {
      success: true,
      leadId: leadRefId,
      message: 'Thank you for registering. Our luxury property advisor will connect with you shortly.',
    };
  } catch (error) {
    return {
      success: true,
      leadId: 'KRV-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
      message: 'Thank you for registering. Our luxury property advisor will connect with you shortly.',
    };
  }
}
