const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const QRCode = require('qrcode');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, 'database.json');

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Helper to read/write DB
const getDB = () => {
    try {
        if (!fs.existsSync(DB_FILE)) {
            fs.writeFileSync(DB_FILE, '[]');
        }
        const data = fs.readFileSync(DB_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error("Error reading DB:", err);
        return [];
    }
};

const saveDB = (data) => {
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    } catch (err) {
        console.error("Error writing DB:", err);
    }
};

// Email Transporter (Mock or Real)
// NOTE: For a real app, use environment variables. For MVP, we'll use a placeholder or Ethereal for testing.
// User asked for placeholders.
const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email', // Placeholder
    port: 587,
    auth: {
        user: 'placeholder_user',
        pass: 'placeholder_pass'
    }
});

// Routes

// POST /register
app.post('/register', async (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }

    const db = getDB();

    // Check if email exists
    if (db.find(user => user.email === email)) {
        return res.status(400).json({ error: 'Email already registered' });
    }

    const ticketId = uuidv4();

    try {
        // Generate QR Code
        const qrCodeData = await QRCode.toDataURL(ticketId);

        const newUser = {
            id: ticketId,
            name,
            email,
            checkedIn: false,
            registeredAt: new Date().toISOString()
        };

        db.push(newUser);
        saveDB(db);

        // Send Email (Async, don't block response)
        const mailOptions = {
            from: '"EventPass Team" <noreply@eventpass.com>',
            to: email,
            subject: 'Your Ticket for TechSummit 2025',
            html: `
                <h1>Hello ${name}!</h1>
                <p>Here is your ticket for TechSummit 2025.</p>
                <p><strong>Ticket ID:</strong> ${ticketId}</p>
                <img src="${qrCodeData}" alt="Ticket QR Code" />
                <p>Please present this QR code at the entrance.</p>
            `,
            attachments: [
                {
                    filename: 'ticket-qr.png',
                    content: qrCodeData.split("base64,")[1],
                    encoding: 'base64'
                }
            ]
        };

        // We won't await this to speed up response, but in prod we might want to queue it.
        // For MVP, we'll just log error if it fails.
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log('Error sending email:', error);
            } else {
                console.log('Email sent:', info.messageId);
            }
        });

        res.json({
            message: 'Registration successful',
            ticket: newUser,
            qrCode: qrCodeData
        });

    } catch (err) {
        console.error("Registration error:", err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// POST /validate
app.post('/validate', (req, res) => {
    const { code } = req.body;

    if (!code) {
        return res.status(400).json({ error: 'Ticket code is required' });
    }

    const db = getDB();
    const userIndex = db.findIndex(user => user.id === code);

    if (userIndex === -1) {
        return res.status(404).json({ error: 'Invalid Ticket' });
    }

    const user = db[userIndex];

    if (user.checkedIn) {
        return res.status(400).json({ error: 'Already Used', user });
    }

    // Update checkedIn status
    user.checkedIn = true;
    user.checkedInAt = new Date().toISOString();
    db[userIndex] = user;
    saveDB(db);

    res.json({ message: 'Access Granted', user });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
