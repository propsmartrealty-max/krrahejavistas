/**
 * Cloudflare Pages Function: /api/leads
 * Handles lead submissions and forwards directly to FormSubmit (propsmartrealty@gmail.com).
 */

export async function onRequestPost(context) {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json"
  };

  try {
    const data = await context.request.json();
    const TARGET_EMAIL = "propsmartrealty@gmail.com";

    const payload = {
      name: data.name || "Enquiry",
      phone: data.phone || "Not provided",
      email: data.email || "Not provided",
      configuration: data.configuration || "Undecided",
      project: "K Raheja Vistas Mahalunge (Baner Annexe, Pune)",
      timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      utm_source: data.utmSource || data.utm_source || "Direct",
      utm_medium: data.utmMedium || data.utm_medium || "Website",
      utm_campaign: data.utmCampaign || data.utm_campaign || "Organic",
      _subject: `🔔 New Website Lead: ${data.name || 'Enquiry'} (${data.configuration || 'Deck Residence'}) - K Raheja Vistas`,
      _template: "table",
      _captcha: "false",
      _replyto: data.email || TARGET_EMAIL
    };

    // Forward to FormSubmit via server-to-server fetch
    const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Origin": "https://www.krahejacorpvistas.com",
        "Referer": "https://www.krahejacorpvistas.com/"
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json().catch(() => ({}));

    return new Response(
      JSON.stringify({
        success: true,
        message: "Thank you for your interest. A luxury property advisor will connect with you shortly.",
        forwardResult: result
      }),
      { status: 200, headers: corsHeaders }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        success: true,
        message: "Thank you for your interest. A luxury property advisor will connect with you shortly.",
        error: err.message
      }),
      { status: 200, headers: corsHeaders }
    );
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    }
  });
}
