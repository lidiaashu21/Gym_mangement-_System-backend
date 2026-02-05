import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  BaseEntity,
} from "typeorm";
import { User } from "./User";
export enum AccessLevel {
  FULL = "Full",
  LIMITED = "Limited",
}
@Entity()
export class Admin extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string | undefined; //commit
  @Column({
    type: "enum",
    enum: AccessLevel,
  })
  access!: AccessLevel;
  @Column()
  position!: string;
  @OneToOne(() => User)
  @JoinColumn()
  user!: User;
}
