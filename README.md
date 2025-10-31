# Request Management System with Email Notifications

This project implements a simple request management system with email notifications using Node.js, Express, and Nodemailer.

## Features

- Submit requests with email notifications
- Approve/reject requests with status updates
- Email notifications for all status changes
- Simple in-memory storage (replace with a database for production)

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   - Copy `.env.example` to `.env`
   - Update the email configuration in `.env` with your Gmail credentials
   - For Gmail, you'll need to generate an App Password if you have 2FA enabled

3. **Start the server**:
   ```bash
   npm start
   # or for development with auto-reload:
   # npm run dev
   ```

4. **Test the API**:
   - Open `test.html` in your browser
   - Submit a new request with your email
   - Use the admin section to approve/reject requests

## API Endpoints

- `POST /submit-request` - Submit a new request
- `POST /approve-request/:id` - Approve a request
- `POST /reject-request/:id` - Reject a request

## Environment Variables

- `EMAIL_HOST` - SMTP server host (e.g., smtp.gmail.com)
- `EMAIL_PORT` - SMTP port (e.g., 587 for Gmail)
- `EMAIL_USER` - Your email address
- `EMAIL_PASS` - Your email password or app password
- `PORT` - Server port (default: 3000)

## Production Notes

- Replace the in-memory storage with a database
- Add authentication/authorization
- Add input validation and sanitization
- Add rate limiting
- Use a proper email service like SendGrid or Mailgun in production
- Add proper error handling and logging
