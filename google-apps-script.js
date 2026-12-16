/**
 * Azeeza Shaik Portfolio — Direct Gmail Delivery Bridge (Google Apps Script)
 *
 * HOW TO ACTIVATE (1-Time Free Setup — Works on Mobile, Laptop, GitHub Pages & file://):
 * 1. Go to https://script.google.com (signed in as shaikazeeza7386@gmail.com) -> click "New project".
 * 2. Delete everything in Code.gs and paste this entire file. Click Save.
 * 3. Click "Deploy" -> "New deployment" -> Select type: "Web app".
 *    - Execute as: Me (shaikazeeza7386@gmail.com)
 *    - Who has access: Anyone
 *    Click "Deploy" and authorize Gmail access once.
 * 4. Copy the Web App URL (https://script.google.com/macros/s/.../exec)
 *    and paste it into DB_CONFIG.googleScriptUrl inside script.js!
 */

const RECIPIENT_EMAIL = "shaikazeeza7386@gmail.com";

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, status: "Azeeza Portfolio Gmail Bridge Active" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || "{}");
    const senderName = (data.name || "Portfolio Visitor").toString().trim();
    const senderEmail = (data.email || "").toString().trim();
    const subject = (data.subject || "Portfolio Inquiry").toString().trim();
    const message = (data.message || "").toString().trim();

    if (!senderEmail || !message) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, error: "Missing email or message" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const emailSubject = `[Portfolio] ${subject} — from ${senderName}`;
    const plainBody =
      `You received a new message from your portfolio:\n\n` +
      `Name: ${senderName}\n` +
      `Email: ${senderEmail}\n` +
      `Subject: ${subject}\n\n` +
      `Message:\n${message}\n`;

    const htmlBody =
      `<div style="font-family:Arial,sans-serif;max-width:600px;padding:18px;border:1px solid #e2e8f0;border-radius:8px;">` +
      `<h2 style="margin:0 0 12px;color:#0f172a;">New Portfolio Message</h2>` +
      `<p style="margin:4px 0;"><strong>Name:</strong> ${escapeHtml(senderName)}</p>` +
      `<p style="margin:4px 0;"><strong>From Email:</strong> ${escapeHtml(senderEmail)}</p>` +
      `<p style="margin:4px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>` +
      `<hr style="margin:14px 0;border:none;border-top:1px solid #e2e8f0;">` +
      `<p style="white-space:pre-wrap;color:#1e293b;line-height:1.6;">${escapeHtml(message)}</p>` +
      `</div>`;

    MailApp.sendEmail({
      to: RECIPIENT_EMAIL,
      replyTo: senderEmail,
      subject: emailSubject,
      body: plainBody,
      htmlBody: htmlBody
    });

    // Ensure self-delivered messages move to Primary Inbox and stay Unread (optional GmailApp scope)
    try {
      Utilities.sleep(1500);
      const threads = GmailApp.search('subject:"' + emailSubject.replace(/"/g, '') + '"', 0, 3);
      for (let i = 0; i < threads.length; i++) {
        threads[i].moveToInbox();
        threads[i].markUnread();
      }
    } catch (_) {
      // Safe to ignore if only MailApp scope is authorized
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
