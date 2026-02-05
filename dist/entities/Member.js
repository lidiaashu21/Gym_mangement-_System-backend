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
exports.Member = exports.UserGender = void 0;
const typeorm_1 = require("typeorm");
const User_1 = require("./User");
const Attendance_1 = require("./Attendance");
const Subscription_1 = require("./Subscription");
const Workoutplan_1 = require("./Workoutplan");
const Dietplan_1 = require("./Dietplan");
var UserGender;
(function (UserGender) {
    UserGender["MALE"] = "Male";
    UserGender["FEMALE"] = "Female";
    UserGender["OTHER"] = "Other";
})(UserGender || (exports.UserGender = UserGender = {}));
let Member = class Member extends User_1.User {
};
exports.Member = Member;
__decorate([
    (0, typeorm_1.Column)({ type: "enum", enum: UserGender }),
    __metadata("design:type", String)
], Member.prototype, "Gender", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Member.prototype, "Height", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Member.prototype, "Weight", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Member.prototype, "goal", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "date", nullable: true }),
    __metadata("design:type", Date)
], Member.prototype, "dateOfBirth", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Member.prototype, "createAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Subscription_1.Subscription, (Sub) => Sub.member),
    __metadata("design:type", Array)
], Member.prototype, "subscription", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Attendance_1.Attendance, (Att) => Att.member),
    __metadata("design:type", Array)
], Member.prototype, "attendance", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Workoutplan_1.WorkoutPlan, (wop) => wop.member),
    __metadata("design:type", Array)
], Member.prototype, "workoutplans", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Dietplan_1.DietPlan, (dietplan) => dietplan.member),
    __metadata("design:type", Array)
], Member.prototype, "dietplans", void 0);
exports.Member = Member = __decorate([
    (0, typeorm_1.Entity)()
], Member);
//# sourceMappingURL=Member.js.map