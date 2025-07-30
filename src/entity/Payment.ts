import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from "typeorm";
import { Subscription } from "./Subscription";
export enum paymentMethod {
  CASH = "Cash",
  ONLINE = "Online",
  CARD = "Card",
}
@Entity()
export class Payment {
  @PrimaryGeneratedColumn("uuid")
  id!: string;
  @Column()
  amount!: number;
  @Column()
  paymentDate!: Date;
  @Column({
    type: "enum",
    enum: paymentMethod,
  })
  PaymentMethod!: paymentMethod;
  @Column()
  receiptNumber!: string;
  @OneToOne(() => Subscription, (sub) => sub.payment)
  subscription!: Subscription;
}
