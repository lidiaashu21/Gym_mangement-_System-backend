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
exports.DietPlan = void 0;
// src/entity/DietPlan.ts
const typeorm_1 = require("typeorm");
const Member_1 = require("./Member");
const Trainer_1 = require("./Trainer");
const Dietitem_1 = require("./Dietitem");
let DietPlan = class DietPlan extends typeorm_1.BaseEntity {
};
exports.DietPlan = DietPlan;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)("uuid"),
    __metadata("design:type", String)
], DietPlan.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], DietPlan.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], DietPlan.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Member_1.Member, (member) => member.dietplans, { nullable: false }),
    __metadata("design:type", Member_1.Member)
], DietPlan.prototype, "member", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Trainer_1.Trainer, (trainer) => trainer.dietplans),
    __metadata("design:type", Trainer_1.Trainer)
], DietPlan.prototype, "trainer", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Dietitem_1.DietItem, (item) => item.dietPlan, { cascade: true }) //delete cascade property specify in the parent
    ,
    __metadata("design:type", Array)
], DietPlan.prototype, "items", void 0);
exports.DietPlan = DietPlan = __decorate([
    (0, typeorm_1.Entity)()
], DietPlan);
//# sourceMappingURL=Dietplan.js.map