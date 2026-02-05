"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const subscription_controller_1 = require("../controller/subscription.controller");
const router = (0, express_1.Router)();
router.get("/", subscription_controller_1.SubscriptionController.getAll);
router.get("/:id", subscription_controller_1.SubscriptionController.getById);
router.post("/", subscription_controller_1.SubscriptionController.create);
router.put("/:id", subscription_controller_1.SubscriptionController.update);
router.delete("/:id", subscription_controller_1.SubscriptionController.delete);
exports.default = router;
//# sourceMappingURL=subscription.route.js.map