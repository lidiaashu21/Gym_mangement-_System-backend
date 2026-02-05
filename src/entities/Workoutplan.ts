// src/entity/WorkoutPlan.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  BaseEntity,
} from "typeorm";
import { Member } from "./Member";
import { Trainer } from "./Trainer";
import { WorkoutSession } from "./WorkoutSession";

@Entity()
export class WorkoutPlan extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  title!: string;

  @Column("text")
  description!: string;
  @CreateDateColumn()
  createAt!: Date;
  @ManyToOne(() => Member, (member) => member.workoutplans)
  member!: Member;

  @ManyToOne(() => Trainer, (trainer) => trainer.workoutplans)
  trainer!: Trainer;

  @OneToMany(() => WorkoutSession, (session) => session.workoutPlan)
  sessions!: WorkoutSession[];
}
