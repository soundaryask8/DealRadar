const {db} = require("./config/firebase");

async function testConnection() {
    try {
        const snapshot = await db.collection("offers").limit(1).get();

        console.log("Firebase connected successfully!");
        console.log("Documents found:", snapshot.size);

    } catch (error) {
        console.error("Firebase connection failed:", error.message);
    }
}

testConnection();