const {db}=require("./config/firebase");

async function addOffer(){
    try{
        const offer={
            brand: "Nykaa",
            title: "20% Off",
            category: "Beauty"
        };
        const docRef=await db.collection("offers").add(offer);
        console.log("offer added!");
        console.log("document id:", docRef.id);

    }
    catch(error){
        console.log(error);
    }
}

//addOffer();

async function getOffers() {
    try {
        const snapshot = await db.collection("offers").get();
          console.log("Query completed!");
        console.log("Number of documents:", snapshot.size);

        snapshot.docs.forEach((doc) => {
            console.log({
                id: doc.id,
                ...doc.data()
            });
        });

    } catch (error) {
        console.error(error);
    }
}

//getOffers();

async function getOfferById() {
    try {
        const doc = await db.collection("offers")
            .doc("ej84oaAtGdBFRg1GZVq9")
            .get();

        if (!doc.exists) {
            console.log("Offer not found!");
            return;
        }

        console.log("Offer found!");
        console.log({
            id: doc.id,
            ...doc.data()
        });

    } catch (error) {
        console.error(error);
    }
}

//getOfferById();
async function updateOffer() {
    try {
        const offerId = "ej84oaAtGdBFRg1GZVq9";

        await db.collection("offers")
            .doc(offerId)
            .update({
                title: "30% Off"
            });

        console.log("Offer updated successfully!");

    } catch (error) {
        console.error(error);
    }
}

//updateOffer();
async function deleteOffer() {
    try {
        const offerId = "ej84oaAtGdBFRg1GZVq9";

        await db.collection("offers")
            .doc(offerId)
            .delete();

        console.log("Offer deleted successfully!");

    } catch (error) {
        console.error(error);
    }
}

deleteOffer();