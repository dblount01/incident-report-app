# Incident Report App

This app provides a simple form for entering incident reports for residents. When a report is submitted, it is stored locally and emailed to the SendGrid list associated with the selected resident.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set the `SENDGRID_API_KEY` environment variable with your SendGrid API key.
3. Populate `netlify/functions/groupLists.json` with the SendGrid list IDs for your 70 residents. The index in the array should correspond to the resident number shown in the form.
4. Optionally set `FROM_EMAIL` to specify the sender address for outgoing emails.

## Development

Run the Netlify dev server:

```bash
npx netlify dev
```

The form is served from `frontend/index.html`.

## Notes

- Submitted reports are stored in `netlify/functions/reports/` as JSON files, grouped by resident.
- Email delivery requires valid SendGrid credentials.
