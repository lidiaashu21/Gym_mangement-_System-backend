// src/entity/DietItem.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  BaseEntity,
} from "typeorm";
import { DietPlan } from "./Dietplan";

@Entity()
export class DietItem extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  foodName!: string;

  @Column()
  quantity!: number;

  @Column()
  time!: string;
  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(() => DietPlan, (plan) => plan.items)
  dietPlan!: DietPlan;
}
