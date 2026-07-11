require('dotenv').config();

const express = require('express');
const path = require('path');
const nodemailer = require('nodemailer');

const programs = require('./data/programs');
const donationLinks = require('./data/donationLinks');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let transporter = null;
if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

app.get('/', (req, res) => {
  res.render('home');
});

app.get('/about', (req, res) => {
  res.render('about');
});

app.get('/programs', (req, res) => {
  res.render('programs', { programs });
});

app.get('/get-involved', (req, res) => {
  res.render('get-involved');
});

app.get('/donate', (req, res) => {
  res.render('donate', { donationLinks });
});

app.get('/contact', (req, res) => {
  res.render('contact');
});

app.post('/contact', async (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Missing required fields.' });
  }

  const toAddress = process.env.CONTACT_TO_EMAIL || 'info@adnen.org.uk';

  if (transporter) {
    try {
      await transporter.sendMail({
        from: `"ADNEN Website" <${process.env.SMTP_USER}>`,
        to: toAddress,
        replyTo: email,
        subject: `New contact form message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      });
    } catch (err) {
      console.error('Failed to send contact email:', err);
      return res.status(500).json({ ok: false, error: 'Failed to send message.' });
    }
  } else {
    console.log('Contact form submission (SMTP not configured, logging only):', { name, email, message });
  }

  res.json({ ok: true });
});

app.use((req, res) => {
  res.status(404).send('Page not found');
});

app.listen(PORT, () => {
  console.log(`ADNEN website listening on http://localhost:${PORT}`);
});
