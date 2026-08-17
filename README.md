# Sri Vibhav Portfolio — Vercel Ready

This version adds:
- Your uploaded profile photo (`profile.jpg`)
- Your uploaded resume (`resume.pdf`) with View Resume links
- Project descriptions presented line-by-line from the resume
- A working contact form frontend
- A Vercel serverless backend at `/api/contact`
- Resend email delivery support

## Deploy to Vercel
1. Upload this folder to GitHub.
2. Import the repository into Vercel.
3. Deploy as a static/Other project.
4. In Vercel Project Settings → Environment Variables add:
   - `RESEND_API_KEY` = your Resend API key
   - `CONTACT_TO` = `srivibhav1@gmail.com`
   - `CONTACT_FROM` = a sender/domain verified in Resend
5. Redeploy.

The form sends the visitor's email as `reply_to`, so you can reply directly from your inbox.

## Files
- index.html
- style.css
- script.js
- api/contact.js
- vercel.json
- profile.jpg
- resume.pdf
