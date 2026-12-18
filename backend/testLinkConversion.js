
require("dotenv").config();

async function testLinkConversion() {
    const response = await fetch(
        "https://developers.cuelinks.com/pub_api/v3/links/convert",
        {
            method: "POST",
            headers: {
                Authorization: `Token ${process.env.CUELINKS_API_KEY}`,
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: JSON.stringify({
    url: "https://www.dotandkey.com/collections/shop-all",
    channel_id: 342282,
    shorten: true
})
        }
    );

    const result = await response.json();

    console.log("HTTP Status:", response.status);
    console.log("Conversion result:", JSON.stringify(result, null, 2));
}

testLinkConversion().catch(console.error);
