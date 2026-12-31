const webhookStore = {};
const MAX_LOGS_PER_TOPIC = 25;

// POST /api/webhooks/*splat
exports.receiveWebhook = (req, res) => {
  res.status(200).send("OK");

  const webhookType = Array.isArray(req.params.splat)
    ? req.params.splat.join("/")
    : req.params.splat;

  if (!webhookStore[webhookType]) {
    webhookStore[webhookType] = [];
  }

  webhookStore[webhookType].unshift({
    receivedAt: new Date().toISOString(),
    shop: req.get("X-Shopify-Shop-Domain") || "unknown",
    topic: req.get("X-Shopify-Topic") || webhookType,
    webhookId: req.get("X-Shopify-Webhook-Id") || "none",
    payload: req.body,
  });

  if (webhookStore[webhookType].length > MAX_LOGS_PER_TOPIC) {
    webhookStore[webhookType].pop();
  }

  console.log(
    `[Webhook Received] ${webhookType} | Shop: ${req.get("X-Shopify-Shop-Domain") || "unknown"}`
  );
};

// GET /api/webhooks/*splat/last
exports.getLastWebhook = (req, res) => {
  const webhookType = Array.isArray(req.params.splat)
    ? req.params.splat.join("/")
    : req.params.splat;

  const logs = webhookStore[webhookType] || [];

  if (logs.length === 0) {
    return res.status(404).json({
      message: `No webhook received yet for '${webhookType}'`,
    });
  }

  res.setHeader("Content-Type", "application/json");
  res.send(JSON.stringify(logs[0], null, 2));
};

// GET /api/webhooks/*splat
exports.getWebhooksByType = (req, res) => {
  const webhookType = Array.isArray(req.params.splat)
    ? req.params.splat.join("/")
    : req.params.splat;

  const logs = webhookStore[webhookType] || [];

  res.setHeader("Content-Type", "application/json");
  res.send(
    JSON.stringify(
      {
        webhookType,
        count: logs.length,
        data: logs,
      },
      null,
      2
    )
  );
};
