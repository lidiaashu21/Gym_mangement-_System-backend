import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  BaseEntity,
} from "typeorm";

import { Trainer } from "./Trainer";

@Entity()
export class Schedule extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;
  @ManyToOne(() => Trainer, (trainer) => trainer.schedules)
  @JoinColumn({ name: "tarinerid" })
  trainer!: Trainer;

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
  trainerId!: string;

  startTime!: string;

  endTime!: string;

  activity!: string;
}
