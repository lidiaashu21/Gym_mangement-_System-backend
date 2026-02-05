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
exports.WorkoutPlan = void 0;
// src/entity/WorkoutPlan.ts
const typeorm_1 = require("typeorm");
const Member_1 = require("./Member");
const Trainer_1 = require("./Trainer");
const WorkoutSession_1 = require("./WorkoutSession");
let WorkoutPlan = class WorkoutPlan extends typeorm_1.BaseEntity {
};
exports.WorkoutPlan = WorkoutPlan;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)("uuid"),
    __metadata("design:type", String)
], WorkoutPlan.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], WorkoutPlan.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)("text"),
    __metadata("design:type", String)
], WorkoutPlan.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], WorkoutPlan.prototype, "createAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Member_1.Member, (member) => member.workoutplans),
    __metadata("design:type", Member_1.Member)
], WorkoutPlan.prototype, "member", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Trainer_1.Trainer, (trainer) => trainer.workoutplans),
    __metadata("design:type", Trainer_1.Trainer)
], WorkoutPlan.prototype, "trainer", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => WorkoutSession_1.WorkoutSession, (session) => session.workoutPlan),
    __metadata("design:type", Array)
], WorkoutPlan.prototype, "sessions", void 0);
exports.WorkoutPlan = WorkoutPlan = __decorate([
    (0, typeorm_1.Entity)()
], WorkoutPlan);
//# sourceMappingURL=Workoutplan.js.map