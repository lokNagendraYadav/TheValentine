import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const { yourName, partnerName, partnerEmail } = req.body;

    if (!yourName || !partnerName || !partnerEmail) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const token = Buffer.from(
      JSON.stringify({ yourName, partnerName })
    ).toString("base64");

    const inviteLink = `${process.env.SITE_URL}/invite/${token}`;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: `"Valentine 💖" <${process.env.EMAIL_USER}>`,
      to: partnerEmail,
      subject: "A Valentine Question for You 💌",
      html: `
        <h2>Hey ${partnerName} 💕</h2>
        <p>${yourName} has something special to ask you.</p>
        <a href="${inviteLink}"
           style="padding:12px 20px;background:#ff4081;
                  color:white;text-decoration:none;
                  border-radius:8px;">
          Open Your Valentine 💖
        </a>
      `
    });

    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Email failed" });
  }
}
