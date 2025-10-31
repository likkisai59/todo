require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const { v4: uuidv4 } = require('uuid');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for requests (replace with database in production)
const requests = new Map();

// Email configuration using Ethereal (no credentials needed)
let transporter;

// Create a test account with Ethereal
const createTestAccount = async () => {
  const testAccount = await nodemailer.createTestAccount();
  
  transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass
    }
  });
  
  console.log('Ethereal test account created:');
  console.log('Email:', testAccount.user);
  console.log('Password:', testAccount.pass);
  console.log('Web interface: https://ethereal.email/');
};

// Initialize the test account
createTestAccount().catch(console.error);

// Helper function to send emails
async function sendEmail(to, subject, text) {
  try {
    // Wait for the test account to be created if it's not ready yet
    if (!transporter) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    const info = await transporter.sendMail({
      from: '"Request System" <noreply@example.com>',
      to,
      subject,
      text,
    });
    
    console.log('Email sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}

// Submit a new request
app.post('/submit-request', async (req, res) => {
  try {
    const { email, requestData } = req.body;
    
    if (!email || !requestData) {
      return res.status(400).json({ error: 'Email and request data are required' });
    }

    const requestId = uuidv4();
    const newRequest = {
      id: requestId,
      email,
      requestData,
      status: 'submitted',
      createdAt: new Date()
    };

    // Store the request
    requests.set(requestId, newRequest);

    // Send confirmation email
    await sendEmail(
      email,
      'Request Submitted',
      'Your request was sent successfully. Someone will review it shortly.'
    );

    res.status(201).json({
      message: 'Request submitted successfully',
      requestId
    });
  } catch (error) {
    console.error('Error submitting request:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Approve a request
app.post('/approve-request/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const request = requests.get(id);

    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    // Update request status
    request.status = 'approved';
    requests.set(id, request);

    // Send approval email
    await sendEmail(
      request.email,
      'Request Approved',
      'Good news! Your request was approved.'
    );

    res.json({ message: 'Request approved successfully' });
  } catch (error) {
    console.error('Error approving request:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Reject a request
app.post('/reject-request/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const request = requests.get(id);

    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    // Update request status
    request.status = 'rejected';
    requests.set(id, request);

    // Send rejection email
    await sendEmail(
      request.email,
      'Request Rejected',
      'Sorry, your request was rejected.'
    );

    res.json({ message: 'Request rejected successfully' });
  } catch (error) {
    console.error('Error rejecting request:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
