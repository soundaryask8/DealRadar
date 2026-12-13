
function validateOffer(req, res, next) {
    const { brand, title, category, sourceUrl, discount } = req.body;

    // Check required fields
    if (!brand || !title || !category || !sourceUrl || !discount) {
        return res.status(400).json({
            message: "All required offer fields must be provided"
        });
    }

    // Check category
    const allowedCategories = ["Fashion", "Beauty"];

    if (!allowedCategories.includes(category)) {
        return res.status(400).json({
            message: "Category must be Fashion or Beauty"
        });
    }

    // Check source URL
    try {
        const url = new URL(sourceUrl);

        if (url.protocol !== "http:" && url.protocol !== "https:") {
            throw new Error("Invalid protocol");
        }
    } catch {
        return res.status(400).json({
            message: "Please provide a valid HTTP or HTTPS source URL"
        });
    }

    // All checks passed
    next();
}

module.exports = {validateOffer};
