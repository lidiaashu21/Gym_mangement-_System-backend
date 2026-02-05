// src/entity/WorkoutSession.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  BaseEntity,
} from "typeorm";
import { WorkoutPlan } from "./Workoutplan";

@Entity()
export class WorkoutSession extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  name!: string;

  @Column()
  sets!: number;

  @Column()
  reps!: number;
  @CreateDateColumn()
  createAt!: Date;

  @ManyToOne(() => WorkoutPlan, (plan) => plan.sessions)
  workoutPlan!: WorkoutPlan;
}
