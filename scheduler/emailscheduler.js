const cron = require('node-cron');
const { admin, db } = require('../configuration/firebase');
const transporter = require('../configuration/nodemailer');

const emailsCollection = db.collection('scheduled_emails');

async function sendEmail(emailDoc) {
  const emailData = emailDoc.data();

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: emailData.recipient,
    subject: emailData.subject,
    text: emailData.body
  };

  try {
    await transporter.sendMail(mailOptions);
    await emailsCollection.doc(emailDoc.id).update({
      status: 'sent',
      sentAt: admin.firestore.FieldValue.serverTimestamp()
    });
  } catch (error) {
    await emailsCollection.doc(emailDoc.id).update({
      status: 'failed',
      error: error.message
    });
  }
}

cron.schedule('* * * * *', async () => {
  const now = new Date();
  const date = now.toISOString().split('T')[0];
  const time = now.toTimeString().slice(0, 5);

  const snapshot = await emailsCollection
    .where('status', '==', 'scheduled')
    .where('scheduledDate', '==', date)
    .get();

  snapshot.forEach(doc => {
    if (doc.data().scheduledTime <= time) {
      sendEmail(doc);
    }
  });
});

console.log('Email scheduler running...');
