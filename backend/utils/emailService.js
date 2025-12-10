const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function sendPickupEmail({ to, orderId, items, eta = '10-15 minutes', contact = 'support@hurrydeal.com' }) {
  if (!to) return;
  const lines = items.map((i) => `${i.qty} x ${i.name}`).join('<br/>');
  const html = `
    <h3>HurryDeal Order Update</h3>
    <p>Your order <strong>${orderId}</strong> has been picked up.</p>
    <p>ETA: ${eta}</p>
    <p>Items:</p>
    <p>${lines}</p>
    <p>Contact: ${contact}</p>
  `;
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: 'Your HurryDeal order is on the way',
    html
  });
}

module.exports = { sendPickupEmail };


