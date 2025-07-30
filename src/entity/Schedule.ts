import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";

import { Trainer } from ./Trainer";

import { User } from "./User";

@Entity()
export class Schedule {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => User, (User) => User.schedules)
  @JoinColumn({ name: "tarinerid" })
  trainer!: User;

  @Column()
  day!: string;

  @Column()
  startTime!: string;

  @Column()
  endTime!: string;

  @Column()
  activity!: string;
}

export class ScheduleDto {
  traierid!: string;

  startTime!: string;

  endTime!: string;

  activity!: string;
}
