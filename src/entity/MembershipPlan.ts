import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";
import { Timestamp, UUID } from "typeorm/driver/mongodb/bson.typings";
@Entity()
export class MembershipPlan {
  @PrimaryGeneratedColumn("uuid")
  id!: string;
  @Column()
  name!: string;
  @Column()
  price!: number;
  @Column()
  duritionInMonth!: number;
  @Column()
  discription!: string;
  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createAt!: Date;
}
