const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { getAuth } = require("firebase-admin/auth");

const serviceAccount = require("../../serviceAccountKey.json.json");

initializeApp({
    credential: cert(serviceAccount)
});

const db = getFirestore();
const adminAuth = getAuth();

module.exports = { db, adminAuth };