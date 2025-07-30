import { Entity, Column, OneToMany } from "typeorm";
import { Workoutplan } from "./Workoutplan";
import { Dietplan } from "./Dietplan";
import { Schedule } from "./Schedule";
import { User } from "./User";
@Entity()
export class Trainer extends User {
  @Column()
  specalization!: string;
  @Column()
  experianceYear!: number;
  @Column()
  certificate!: string;
  @OneToMany(() => Workoutplan, (wp) => Workoutplan.trainer)
  workoutplans!: Workoutplan[];
  @OneToMany(() => Dietplan, (dp) => Dietplan.trainer)
  dietplans!: Dietplan[];
  @OneToMany(() => Schedule, (Schedule) => Schedule.trainer)
  schedules!: Schedule[];
}
