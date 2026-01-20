const admin = require('../configuration/firebase');
const db = admin.firestore();
const emailsCollection = db.collection('scheduled_emails');

// CREATE EMAIL
const createEmail = async (req, res) => {
  try {
    const { recipient, subject, body, scheduledDate, scheduledTime } = req.body;

    if (!recipient || !subject || !body || !scheduledDate || !scheduledTime) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const emailData = {
      recipient,
      subject,
      body,
      scheduledDate,
      scheduledTime,
      status: "scheduled",
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      sentAt: null
    };

    const docRef = await emailsCollection.add(emailData);

    res.status(201).json({
      id: docRef.id,
      ...emailData
    });
  } catch (error) {
    console.error("Create email error:", error);
    res.status(500).json({ error: "Failed to create email" });
  }
};

// GET ALL EMAILS
const getAllEmails = async (req, res) => {
  try {
    const snapshot = await emailsCollection.get(); 

    const emails = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.status(200).json(emails);
  } catch (error) {
    console.error("Firestore error:", error);
    res.status(500).json({ error: error.message });
  }
};

// GET SINGLE EMAIL
const getEmailById = async (req, res) => {
  try {
    const doc = await emailsCollection.doc(req.params.id).get();

    if (!doc.exists) {
      return res.status(404).json({ error: "Email not found" });
    }

    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch email" });
  }
};

// DELETE EMAIL
const deleteEmail = async (req, res) => {
  try {
    await emailsCollection.doc(req.params.id).delete();
    res.json({ message: "Email deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete email" });
  }
};

// UPDATE STATUS
const updateEmailStatus = async (req, res) => {
  try {
    const { status } = req.body;

    await emailsCollection.doc(req.params.id).update({
      status,
      ...(status === "sent" && {
        sentAt: admin.firestore.FieldValue.serverTimestamp()
      })
    });

    res.json({ message: "Status updated" });
  } catch (error) {
    res.status(500).json({ error: "Failed to update status" });
  }
};

// MANUAL SEND (dummy for now)
const manualSend = async (req, res) => {
  res.json({ message: "Manual send triggered (logic pending)" });
};

module.exports = {
  createEmail,
  getAllEmails,
  getEmailById,
  deleteEmail,
  updateEmailStatus,
  manualSend
};

