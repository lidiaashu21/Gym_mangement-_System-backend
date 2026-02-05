import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  BaseEntity,
} from "typeorm";
import { Member } from "./Member";

@Entity()
export class Attendance extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;
  @Column({ type: "date" })
  date: string;
  @ManyToOne(() => Member, (member) => member.attendance)
  member!: Member;

  @Column({ type: "timestamp", nullable: false })
  checkInTime!: Date;

  @Column({ type: "timestamp", nullable: true })
  checkOutTime!: Date;
  @CreateDateColumn()
  createdAt!: Date;
}
