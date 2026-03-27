import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  phone?: string;
  company?: string;
  projectDetails?: string;
  source?: string;
}

export async function sendContactEmail(data: ContactFormData) {
  const { name, email, message, phone, company, projectDetails, source } = data;

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #066aab;">New Contact Form Submission</h2>
      <p style="color: #555;"><strong>Source Page:</strong> ${source || "Unknown"}</p>
      <hr style="border: 1px solid #e5e7eb;" />
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #32373c;">Name:</td>
          <td style="padding: 8px 0;">${name}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #32373c;">Email:</td>
          <td style="padding: 8px 0;"><a href="mailto:${email}">${email}</a></td>
        </tr>
        ${phone ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #32373c;">Phone:</td><td style="padding: 8px 0;">${phone}</td></tr>` : ""}
        ${company ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #32373c;">Company:</td><td style="padding: 8px 0;">${company}</td></tr>` : ""}
      </table>
      <hr style="border: 1px solid #e5e7eb;" />
      <h3 style="color: #32373c;">Message:</h3>
      <p style="color: #555; line-height: 1.6;">${message}</p>
      ${projectDetails ? `<h3 style="color: #32373c;">Project Details:</h3><p style="color: #555; line-height: 1.6;">${projectDetails}</p>` : ""}
    </div>
  `;

  await transporter.sendMail({
    from: `"Decision Foundry Website" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_EMAIL || "nanzwilly@gmail.com",
    replyTo: email,
    subject: `New Contact: ${name} - Decision Foundry`,
    html: htmlBody,
    text: `Name: ${name}\nEmail: ${email}\n${phone ? `Phone: ${phone}\n` : ""}${company ? `Company: ${company}\n` : ""}Message: ${message}\n${projectDetails ? `Project Details: ${projectDetails}` : ""}`,
  });
}
