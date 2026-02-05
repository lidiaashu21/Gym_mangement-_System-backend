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
exports.Trainer = void 0;
const typeorm_1 = require("typeorm");
const Workoutplan_1 = require("./Workoutplan");
const Dietplan_1 = require("./Dietplan");
const Schedule_1 = require("./Schedule");
const User_1 = require("./User");
let Trainer = class Trainer extends User_1.User {
};
exports.Trainer = Trainer;
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Trainer.prototype, "specalization", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Trainer.prototype, "experianceYear", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Trainer.prototype, "certificate", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Workoutplan_1.WorkoutPlan, (WorkoutPlan) => WorkoutPlan.trainer),
    __metadata("design:type", Array)
], Trainer.prototype, "workoutplans", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Dietplan_1.DietPlan, (DietPlan) => DietPlan.trainer),
    __metadata("design:type", Array)
], Trainer.prototype, "dietplans", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Schedule_1.Schedule, (Schedule) => Schedule.trainer),
    __metadata("design:type", Array)
], Trainer.prototype, "schedules", void 0);
exports.Trainer = Trainer = __decorate([
    (0, typeorm_1.Entity)()
], Trainer);
//# sourceMappingURL=Trainer.js.map