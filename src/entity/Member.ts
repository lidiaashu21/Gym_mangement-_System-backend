import { Entity, OneToMany, Column } from "typeorm";
import { User } from "./User";
import { Attendance } from "./Attendance";
import { Subscription } from "./Subscription";
import { Workoutplan } from "./Workoutplan";
import { Dietplan } from "./Dietplan";
export enum UserGender {
  MALE = "Male",
  FEMALE = "Female",
  OTHER = "Other",
}
@Entity()
export class Member extends User {
  @Column({ type: "enum", enum: UserGender })
  Gender!: UserGender;
  @Column()
  Height!: number;
  @Column()
  Weight!: number;
  @Column()
  goal!: string;
  @Column()
  @Column({ type: "date", nullable: true })
  dateOfBirth: string;
  @OneToMany(() => Subscription, (Sub) => Sub.Member)
  subscription!: Subscription[];
  @OneToMany(() => Attendance, (Att) => Att.Member)
  attendance!: Attendance[];
  @OneToMany(() => Workoutplan, (WOP) => WOP.Member)
  workoutplan!: Workoutplan[];
  @OneToMany(() => Dietplan, (DP) => DP.Member)
  dietplan!: Dietplan[];
}
