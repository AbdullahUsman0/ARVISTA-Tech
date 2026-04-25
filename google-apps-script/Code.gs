// ============================================================
// Google Apps Script — ARVista Form Handler
// ============================================================
// This script handles form submissions from the ARVista website.
// It routes data to different sheets based on the form type.
//
// SETUP INSTRUCTIONS:
// 1. Go to https://script.google.com
// 2. Create a new project
// 3. Paste this entire code into the editor
// 4. Create a Google Sheet with 3 tabs:
//    - "Applications" (for careers form)
//    - "Contacts" (for contact form)
//    - "Demos" (for demo request form)
// 5. Replace SPREADSHEET_ID below with your Google Sheet ID
// 6. Click Deploy → New Deployment → Web App
// 7. Set "Execute as" → Me
// 8. Set "Who has access" → Anyone
// 9. Click Deploy and copy the Web App URL
// 10. Paste the URL in your .env.local file
// ============================================================

const SPREADSHEET_ID = 'YOUR_GOOGLE_SHEET_ID_HERE';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    
    // Route to appropriate sheet based on data type
    if (data.type === 'contact') {
      return handleContact(ss, data);
    } else if (data.type === 'demo') {
      return handleDemo(ss, data);
    } else {
      // Default: career application
      return handleApplication(ss, data);
    }
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ 
        status: 'error', 
        message: error.toString() 
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function handleApplication(ss, data) {
  const sheet = ss.getSheetByName('Applications') || ss.insertSheet('Applications');
  
  // Add headers if sheet is empty
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Timestamp', 'Position', 'Name', 'Email', 
      'Mobile', 'LinkedIn', 'Why Applying'
    ]);
    // Format header row
    sheet.getRange(1, 1, 1, 7)
      .setFontWeight('bold')
      .setBackground('#1F3864')
      .setFontColor('#FFFFFF');
  }
  
  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.position || '',
    data.name || '',
    data.email || '',
    data.mobile || '',
    data.linkedin || '',
    data.why || ''
  ]);
  
  // Send confirmation email (optional)
  if (data.email) {
    try {
      MailApp.sendEmail({
        to: data.email,
        subject: 'Application Received — ARVista Technologies',
        htmlBody: `
          <h2>Thank you for applying, ${data.name}!</h2>
          <p>We've received your application for <strong>${data.position}</strong>.</p>
          <p>Our team will review your application and get back to you within 3 business days.</p>
          <br>
          <p>Best regards,<br>ARVista Technologies Team</p>
        `
      });
    } catch (emailErr) {
      // Email sending is optional, don't fail the submission
      console.log('Email error:', emailErr);
    }
  }
  
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'success', type: 'application' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function handleContact(ss, data) {
  const sheet = ss.getSheetByName('Contacts') || ss.insertSheet('Contacts');
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Timestamp', 'Name', 'Email', 'Message']);
    sheet.getRange(1, 1, 1, 4)
      .setFontWeight('bold')
      .setBackground('#1F3864')
      .setFontColor('#FFFFFF');
  }
  
  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.name || '',
    data.email || '',
    data.message || ''
  ]);
  
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'success', type: 'contact' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function handleDemo(ss, data) {
  const sheet = ss.getSheetByName('Demos') || ss.insertSheet('Demos');
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Timestamp', 'Name', 'Restaurant', 
      'Menu Items', 'Phone', 'Preferred Date'
    ]);
    sheet.getRange(1, 1, 1, 6)
      .setFontWeight('bold')
      .setBackground('#1F3864')
      .setFontColor('#FFFFFF');
  }
  
  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.name || '',
    data.restaurant || '',
    data.menuItems || '',
    data.phone || '',
    data.preferredDate || ''
  ]);
  
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'success', type: 'demo' }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Test function (run manually to verify)
function testDoPost() {
  const testEvent = {
    postData: {
      contents: JSON.stringify({
        timestamp: new Date().toISOString(),
        position: 'WebAR/Frontend Engineer',
        name: 'Test User',
        email: 'test@example.com',
        mobile: '+971501234567',
        linkedin: 'https://linkedin.com/in/test',
        why: 'Testing the form submission.'
      })
    }
  };
  
  const result = doPost(testEvent);
  Logger.log(result.getContent());
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ 
      status: 'ok', 
      message: 'ARVista Form Handler is running.' 
    }))
    .setMimeType(ContentService.MimeType.JSON);
}
