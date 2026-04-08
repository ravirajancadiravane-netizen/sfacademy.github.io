import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import multer from "multer";

dotenv.config();

// Configure multer for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Email Transporter
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER?.trim(),
      pass: process.env.EMAIL_PASS?.trim(),
    },
  });

  // API Routes
  app.post("/api/contact", async (req, res) => {
    const { name, email, program, message } = req.body;

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn("Email credentials not configured. Logging message to console.");
      console.log("Contact Form Submission:", { name, email, program, message });
      return res.status(503).json({ 
        error: "Email service not configured. Please set EMAIL_USER and EMAIL_PASS in the App Secrets (Settings menu)." 
      });
    }

    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: "sfacademy.2026@gmail.com",
        replyTo: email,
        subject: `New Contact Form Submission from ${name}`,
        text: `
          Name: ${name}
          Email: ${email}
          Program: ${program}
          Message: ${message}
        `,
      });
      res.status(200).json({ status: "success" });
    } catch (error: any) {
      console.error("Error sending email (Contact):", error);
      if (error.code === 'EAUTH') {
        let errorMessage = "Authentication failed. Please check your EMAIL_USER and EMAIL_PASS.";
        if (process.env.EMAIL_USER?.endsWith('@gmail.com')) {
          errorMessage = "Gmail Authentication failed. You MUST use a 16-character 'App Password', not your regular password. Ensure 2-Step Verification is enabled in your Google Account.";
        }
        return res.status(401).json({ error: errorMessage });
      }
      res.status(500).json({ error: "Failed to send email. Please try again later." });
    }
  });

  app.post("/api/admissions", async (req, res) => {
    const { studentName, parentName, email, phone, program, message } = req.body;

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn("Email credentials not configured. Logging admission application to console.");
      console.log("Admission Application:", { studentName, parentName, email, phone, program, message });
      return res.status(503).json({ 
        error: "Email service not configured. Please set EMAIL_USER and EMAIL_PASS in the App Secrets (Settings menu)." 
      });
    }

    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: "sfacademy.2026@gmail.com",
        replyTo: email,
        subject: `New Admission Application: ${studentName}`,
        text: `
          Student Name: ${studentName}
          Parent Name: ${parentName}
          Email: ${email}
          Phone: ${phone}
          Program: ${program}
          Message: ${message || "No additional message"}
        `,
      });
      res.status(200).json({ status: "success" });
    } catch (error: any) {
      console.error("Error sending email (Admissions):", error);
      if (error.code === 'EAUTH') {
        let errorMessage = "Authentication failed. Please check your EMAIL_USER and EMAIL_PASS.";
        if (process.env.EMAIL_USER?.endsWith('@gmail.com')) {
          errorMessage = "Gmail Authentication failed. You MUST use a 16-character 'App Password', not your regular password. Ensure 2-Step Verification is enabled in your Google Account.";
        }
        return res.status(401).json({ error: errorMessage });
      }
      res.status(500).json({ error: "Failed to send email. Please try again later." });
    }
  });

  app.post("/api/careers", upload.single("resume"), async (req, res) => {
    const { name, email, phone, role } = req.body;
    const resume = req.file;
    
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn("Email credentials not configured. Logging career application to console.");
      console.log("Career Application:", { name, email, phone, role });
      return res.status(503).json({ 
        error: "Email service not configured. Please set EMAIL_USER and EMAIL_PASS in the App Secrets (Settings menu)." 
      });
    }

    try {
      const mailOptions: any = {
        from: process.env.EMAIL_USER,
        to: "sfacademy.2026@gmail.com",
        replyTo: email,
        subject: `New Career Application: ${role} - ${name}`,
        text: `
          Name: ${name}
          Email: ${email}
          Phone: ${phone}
          Role: ${role}
        `,
      };

      if (resume) {
        mailOptions.attachments = [
          {
            filename: resume.originalname,
            content: resume.buffer,
          },
        ];
      }

      await transporter.sendMail(mailOptions);
      res.status(200).json({ status: "success" });
    } catch (error: any) {
      console.error("Error sending email (Careers):", error);
      if (error.code === 'EAUTH') {
        let errorMessage = "Authentication failed. Please check your EMAIL_USER and EMAIL_PASS.";
        if (process.env.EMAIL_USER?.endsWith('@gmail.com')) {
          errorMessage = "Gmail Authentication failed. You MUST use a 16-character 'App Password', not your regular password. Ensure 2-Step Verification is enabled in your Google Account.";
        }
        return res.status(401).json({ error: errorMessage });
      }
      res.status(500).json({ error: "Failed to send email. Please try again later." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
