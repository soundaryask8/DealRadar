
const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { getAuth } = require("firebase-admin/auth");

let serviceAccount;

if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    serviceAccount = JSON.parse(
        process.env.FIREBASE_SERVICE_ACCOUNT_JSON
    );
} else {
    // Local development only
    serviceAccount = require("../../serviceAccountKey.json.json");
}

initializeApp({
    credential: cert(serviceAccount)
});

const db = getFirestore();
const adminAuth = getAuth();

module.exports = { db, adminAuth };
