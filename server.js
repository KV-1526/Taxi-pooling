require('dotenv').config();

const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SENDER_EMAIL,
    pass: process.env.SENDER_PASSWORD,
  },
});

app.post('/api/book', async (req, res) => {
  const { pickup, drop, date, time, tripType, vehicleType } = req.body;

  if (!pickup || !drop || !date || !time || !tripType || !vehicleType) {
    return res.status(400).json({
      success: false,
      message: 'Please fill in all booking details.',
    });
  }

  const mailOptions = {
    from: process.env.SENDER_EMAIL,
    to: process.env.RECEIVER_EMAIL,
    subject: `New Cab Booking - ${pickup} to ${drop}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 2px solid #FFC107; border-radius: 8px; overflow: hidden;">
        <div style="background: #000; color: #FFC107; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">Bangalore Pro Cabs</h1>
          <p style="margin: 5px 0 0; color: #fff;">New Booking Request</p>
        </div>
        <div style="padding: 24px; background: #f9f9f9;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold; color: #333;">Pickup Location</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; color: #555;">${pickup}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold; color: #333;">Drop Location</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; color: #555;">${drop}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold; color: #333;">Date</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; color: #555;">${date}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold; color: #333;">Time</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; color: #555;">${time}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold; color: #333;">Trip Type</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; color: #555;">${tripType}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #333;">Vehicle Type</td>
              <td style="padding: 10px; color: #555;">${vehicleType}</td>
            </tr>
          </table>
        </div>
        <div style="background: #FFC107; padding: 12px; text-align: center; color: #000; font-size: 12px;">
          Booking received via Bangalore Pro Cabs website
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: 'Booking sent successfully! We will contact you shortly.' });
  } catch (error) {
    console.error('Email error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to send booking. Please try again or call us directly.',
    });
  }
});

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Bangalore Pro Cabs server running at http://localhost:${PORT}`);
});
