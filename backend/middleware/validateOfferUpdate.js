
const allowedFields = [
    "title",
    "discount",
    "category",
    "sourceUrl",
    "expiryDate",
    "description"
];

function validateOfferUpdate(req, res, next) {
    const updates = req.body;

    if (!updates || Object.keys(updates).length === 0) {
        return res.status(400).json({
            message: "Please provide at least one field to update"
        });
    }

    const invalidFields = Object.keys(updates).filter(
        field => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        return res.status(400).json({
            message: "Invalid fields",
            invalidFields
        });
    }
    // Check that values are not empty
    for (const [field, value] of Object.entries(updates)) {

        if (typeof value !== "string" || !value.trim()) {
            return res.status(400).json({
                message: `${field} must be a non-empty string`
            });
        }
    }

    // Check category
    if (
        updates.category &&
        !["Fashion", "Beauty"].includes(updates.category)
    ) {
        return res.status(400).json({
            message: "Category must be Fashion or Beauty"
        });
    }

    next();
   
}

module.exports = { validateOfferUpdate };
