// src/entity/Subscription.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  ManyToOne,
  BaseEntity,
} from "typeorm";
import { Member } from "./Member";
import { MembershipPlan } from "./MembershipPlan";
import { Payment } from "./Payment";

export enum paymentStatus {
  PENDING = "Panding",
  PAID = "Paid",
  FAILED = "Failed",
}

@Entity()
export class Subscription extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;
  @Column({
    type: "enum",
    enum: paymentStatus,
  })
  PaymentStatus!: paymentStatus;
  @ManyToOne(() => Member, (member) => member.subscription)
  member!: Member;

  @OneToOne(() => MembershipPlan)
  @JoinColumn()
  plan!: MembershipPlan;

  @OneToOne(() => Payment, { cascade: true })
  @JoinColumn()
  payment!: Payment;

  @Column()
  startDate!: Date;

  @Column()
  endDate!: Date;

  @Column({ type: "boolean", default: true })
  isActive!: boolean;
}
