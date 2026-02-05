import { Entity, Column, OneToMany } from "typeorm";
import { WorkoutPlan } from "./Workoutplan";
import { DietPlan } from "./Dietplan";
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
  @OneToMany(() => WorkoutPlan, (WorkoutPlan) => WorkoutPlan.trainer)
  workoutplans!: WorkoutPlan[];
  @OneToMany(() => DietPlan, (DietPlan) => DietPlan.trainer)
  dietplans!: DietPlan[];
  @OneToMany(() => Schedule, (Schedule) => Schedule.trainer)
  schedules!: Schedule[];
}
