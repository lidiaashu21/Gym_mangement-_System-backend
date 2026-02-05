import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  CreateDateColumn,
  BaseEntity,
} from "typeorm";
import { Subscription } from "./Subscription";
import { date } from "yup";
export enum paymentMethod {
  CASH = "Cash",
  ONLINE = "Online",
  CARD = "Card",
}
@Entity()
export class Payment extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;
  @Column()
  amount!: number;
  @Column()
  paymentDate!: Date;

  @CreateDateColumn()
  createdAt!: Date;

  @Column({
    type: "enum",
    enum: paymentMethod,
  })
  PaymentMethod!: paymentMethod;
  @Column({ type: "timestamp" })
  date!: Date;
  @Column()
  receiptNumber!: string;
  @OneToOne(() => Subscription, (sub) => sub.payment)
  subscription!: Subscription;
}
