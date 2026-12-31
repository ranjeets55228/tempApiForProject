const express = require("express");
const router = express.Router();
const webhookController = require("../controllers/webhookController");

// Receiver
router.post("/*", webhookController.receiveWebhook);

// Viewers (Keep /last above the general wildcard)
router.get("/*/last", webhookController.getLastWebhook);
router.get("/*", webhookController.getWebhooksByType);

module.exports = router;
