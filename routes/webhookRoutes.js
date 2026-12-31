const express = require("express");
const router = express.Router();
const webhookController = require("../controllers/webhookController");

// Receiver (Express v5 named wildcard)
router.post("/*splat", webhookController.receiveWebhook);

// Viewers (Keep /last above the general wildcard)
router.get("/*splat/last", webhookController.getLastWebhook);
router.get("/*splat", webhookController.getWebhooksByType);

module.exports = router;
