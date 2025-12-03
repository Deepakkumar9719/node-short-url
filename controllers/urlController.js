const Url = require("../models/Url");
const { nanoid } = require("nanoid");

// CREATE SHORT URL
exports.shorten = async (req, res) => {
    try {
        const { longUrl } = req.body;

        if (!longUrl) {
            return res.status(400).json({ error: "URL is required" });
        }

        const shortId = nanoid(8);
        await Url.create(longUrl, shortId);

        res.json({
            success: true,
            shortUrl: `${req.protocol}://${req.get("host")}/api/${shortId}`
        });

    } catch (err) {
        res.status(500).json({ error: "Server error", details: err });
    }
};


// REDIRECT SHORT URL
exports.redirectUrl = async (req, res) => {
    try {
        const id = req.params.id;
        const rows = await Url.findByShortId(id);

        if (!rows || rows.length === 0) {
            return res.status(404).send("URL not found");
        }

        return res.redirect(rows[0].longUrl);

    } catch (err) {
        res.status(500).send("Server Error");
    }
};
