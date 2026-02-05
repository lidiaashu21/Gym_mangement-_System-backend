// src/entity/User.ts
import {
  PrimaryGeneratedColumn,
  Column,
  BaseEntity,
  Entity,
  OneToOne,
  JoinColumn,
} from "typeorm";
import { Admin } from "./Admin";
export enum UserRole {
  MEMBER = "Member",
  TRAINER = "Trainer",
  ADMIN = "Admin",
  SUPERADMIN = "Super Admin",
}

@Entity()
export class User extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  fullName!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column()
  phone!: string;

  @Column({
    type: "enum",
    enum: UserRole,
    default: UserRole.MEMBER,
  })
  role!: UserRole;

  @Column({ nullable: true })
  imagePath!: string;

  @Column({
    type: "timestamp",
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt!: Date;

  @Column({
    type: "timestamp",
    default: () => "CURRENT_TIMESTAMP",
    onUpdate: "CURRENT_TIMESTAMP",
  })
  updatedAt!: Date;
  @OneToOne(() => User, { cascade: true })
  @JoinColumn()
  user!: User;

  @OneToOne(() => Admin, (admin) => admin.user)
  admin: Admin;
}
