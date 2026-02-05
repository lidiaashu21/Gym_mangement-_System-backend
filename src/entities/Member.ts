import {
  Entity,
  OneToMany,
  Column,
  CreateDateColumn,
  PrimaryColumn,
} from "typeorm";
import { User } from "./User";
import { Attendance } from "./Attendance";
import { Subscription } from "./Subscription";
import { WorkoutPlan } from "./Workoutplan";
import { DietPlan } from "./Dietplan";
export enum UserGender {
  MALE = "Male",
  FEMALE = "Female",
  OTHER = "Other",
}
@Entity()
export class Member extends User {
  @PrimaryColumn("uuid")
  id!: string;

  @Column({ type: "enum", enum: UserGender })
  Gender!: UserGender;
  @Column()
  Height!: number;
  @Column()
  Weight!: number;
  @Column()
  goal!: string;
  @Column({ type: "date" })
  dateOfBirth!: Date;
  @CreateDateColumn()
  createAt!: Date;
  @OneToMany(() => Subscription, (Sub) => Sub.member)
  subscription!: Subscription[];
  @OneToMany(() => Attendance, (Att) => Att.member)
  attendance!: Attendance[];
  @OneToMany(() => WorkoutPlan, (wop) => wop.member)
  workoutplans!: WorkoutPlan[];
  @OneToMany(() => DietPlan, (dietplan) => dietplan.member)
  dietplans!: DietPlan[];
}
