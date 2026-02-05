"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Subscription = exports.paymentStatus = void 0;
// src/entity/Subscription.ts
const typeorm_1 = require("typeorm");
const Member_1 = require("./Member");
const MembershipPlan_1 = require("./MembershipPlan");
const Payment_1 = require("./Payment");
var paymentStatus;
(function (paymentStatus) {
    paymentStatus["PENDING"] = "Panding";
    paymentStatus["PAID"] = "Paid";
    paymentStatus["FAILED"] = "Failed";
})(paymentStatus || (exports.paymentStatus = paymentStatus = {}));
let Subscription = class Subscription extends typeorm_1.BaseEntity {
};
exports.Subscription = Subscription;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)("uuid"),
    __metadata("design:type", String)
], Subscription.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: "enum",
        enum: paymentStatus,
    }),
    __metadata("design:type", String)
], Subscription.prototype, "PaymentStatus", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Member_1.Member, (member) => member.subscription),
    __metadata("design:type", Member_1.Member)
], Subscription.prototype, "member", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => MembershipPlan_1.MembershipPlan),
    (0, typeorm_1.JoinColumn)(),
    __metadata("design:type", MembershipPlan_1.MembershipPlan)
], Subscription.prototype, "plan", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => Payment_1.Payment, { cascade: true }),
    (0, typeorm_1.JoinColumn)(),
    __metadata("design:type", Payment_1.Payment)
], Subscription.prototype, "payment", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Date)
], Subscription.prototype, "startDate", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Date)
], Subscription.prototype, "endDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "boolean", default: true }),
    __metadata("design:type", Boolean)
], Subscription.prototype, "isActive", void 0);
exports.Subscription = Subscription = __decorate([
    (0, typeorm_1.Entity)()
], Subscription);
//# sourceMappingURL=Subscription.js.map