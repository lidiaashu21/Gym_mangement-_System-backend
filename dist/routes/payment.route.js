"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const payment_controller_1 = require("../controller/payment.controller");
const router = (0, express_1.Router)();
router.get("/", payment_controller_1.PaymentController.getAll);
router.get("/:id", payment_controller_1.PaymentController.getById);
router.post("/", payment_controller_1.PaymentController.create);
router.put("/:id", payment_controller_1.PaymentController.update);
router.delete("/:id", payment_controller_1.PaymentController.delete);
exports.default = router;
//# sourceMappingURL=payment.route.js.map