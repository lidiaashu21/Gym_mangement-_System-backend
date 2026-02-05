// src/entity/DietPlan.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToMany,
  BaseEntity,
} from "typeorm";
import { Member } from "./Member";
import { Trainer } from "./Trainer";
import { DietItem } from "./Dietitem";

@Entity()
export class DietPlan extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  title!: string;
  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(() => Member, (member) => member.dietplans, { nullable: false })
  member!: Member;

  @ManyToOne(() => Trainer, (trainer) => trainer.dietplans)
  trainer!: Trainer;

  @OneToMany(() => DietItem, (item) => item.dietPlan, { cascade: true }) //delete cascade property specify in the parent
  items!: DietItem[];
}
