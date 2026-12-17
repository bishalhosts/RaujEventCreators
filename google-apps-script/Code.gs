/**
 * RECC website enquiry handler.
 * Deploy as a Google Apps Script Web App:
 * Execute as: Me
 * Who has access: Anyone
 */
const RECC_INBOX = 'reccmgmt@gmail.com';
const RECC_COMPANY = 'Rauj Events Creators Company Pvt. Ltd.';

function doGet() {
  return HtmlService.createHtmlOutput('RECC enquiry endpoint is running.');
}

function doPost(e) {
  try {
    const p = (e && e.parameter) ? e.parameter : {};

    // Quietly accept honeypot submissions without sending email.
    if (String(p.website || '').trim() !== '') {
      return response_('Thank you.', true);
    }

    const name = clean_(p.name, 100);
    const email = clean_(p.email, 160);
    const phone = clean_(p.phone, 40);
    const service = clean_(p.event, 100);
    const date = clean_(p.date, 30);
    const message = clean_(p.message, 4000);

    if (!name || !email || !message || !service) {
      return response_('Please complete the required fields and submit again.', false);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return response_('Please enter a valid email address.', false);
    }

    // Basic repeat-submit protection for the same email address.
    const cache = CacheService.getScriptCache();
    const key = 'recc_' + Utilities.base64EncodeWebSafe(email.toLowerCase()).slice(0, 80);
    if (cache.get(key)) {
      return response_('We have already received a recent enquiry from this email.', false);
    }

    const subject = 'New website enquiry — ' + name;
    const body = [
      'A new enquiry was submitted through the RECC website.',
      '',
      'Name: ' + name,
      'Email: ' + email,
      'Phone: ' + (phone || 'Not provided'),
      'Service: ' + service,
      'Preferred date: ' + (date || 'Not provided'),
      '',
      'Message:',
      message,
      '',
      'Sent from the RECC website contact form.'
    ].join('\n');

    MailApp.sendEmail({
      to: RECC_INBOX,
      replyTo: email,
      subject: subject,
      body: body,
      name: RECC_COMPANY
    });

    cache.put(key, 'sent', 60);
    return response_('Thank you. Your enquiry has been sent to RECC.', true);
  } catch (err) {
    console.error(err);
    return response_('Sorry, the enquiry could not be sent. Please contact RECC by phone or email.', false);
  }
}

function clean_(value, maxLength) {
  return String(value || '').replace(/[<>]/g, '').trim().slice(0, maxLength);
}

function response_(message, success) {
  const payload = JSON.stringify({ type: 'recc-form-result', ok: Boolean(success), message: String(message) });
  const html = '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body><script>window.parent.postMessage(' + payload + ', "*");</script></body></html>';
  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
