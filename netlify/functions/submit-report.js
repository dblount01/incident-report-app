const fs = require('fs');
const path = require('path');
const sgMail = require('@sendgrid/mail');
const lists = require('./groupLists.json');

sgMail.setApiKey(process.env.SENDGRID_API_KEY || '');

exports.handler = async function(event, context) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const data = JSON.parse(event.body || '{}');
  const index = parseInt(data.residentIndex, 10);
  const description = data.description || '';
  if (isNaN(index) || !description) {
    return { statusCode: 400, body: 'Invalid request' };
  }

  const listId = lists[index];
  const timestamp = new Date().toISOString();
  const report = { timestamp, residentIndex: index, description };

  try {
    // Save report to local file
    const dir = path.join(__dirname, 'reports');
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, `resident-${index + 1}.json`);
    let existing = [];
    if (fs.existsSync(file)) {
      existing = JSON.parse(fs.readFileSync(file, 'utf8'));
    }
    existing.push(report);
    fs.writeFileSync(file, JSON.stringify(existing, null, 2));
  } catch (err) {
    console.error('Error saving report', err);
    return { statusCode: 500, body: 'Failed to save report' };
  }

  // Send email via SendGrid if API key and list ID are configured
  if (process.env.SENDGRID_API_KEY && listId) {
    try {
      await sgMail.send({
        to: listId, // list ID string or email
        from: process.env.FROM_EMAIL || 'noreply@example.com',
        subject: `Incident Report for Resident ${index + 1}`,
        text: description,
      });
    } catch (err) {
      console.error('Error sending email', err);
    }
  }

  return { statusCode: 200, body: 'Report submitted' };
};
