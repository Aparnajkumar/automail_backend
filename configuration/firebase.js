const admin = require("firebase-admin");
const serviceAccount = require("../serviceAccountkey.json.json");

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

module.exports = admin;
