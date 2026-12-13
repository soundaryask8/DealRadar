
const { db } = require("./config/firebase");

async function makeAdmin() {
    try {
        // Get the Firebase UID from the terminal argument
        const uid = process.argv[2];

        if (!uid) {
            throw new Error("Please provide a Firebase UID.");
        }

        // Find the user's Firestore document
        const userRef = db.collection("users").doc(uid);
        const userDoc = await userRef.get();

        if (!userDoc.exists) {
            throw new Error("User profile not found.");
        }

        // Promote the user to admin
        await userRef.update({
            role: "admin"
        });

        console.log("Successfully promoted user to admin!");
        console.log("UID:", uid);

    } catch (error) {
        console.error("Admin promotion failed:", error.message);
        process.exitCode = 1;
    }
}

makeAdmin();
