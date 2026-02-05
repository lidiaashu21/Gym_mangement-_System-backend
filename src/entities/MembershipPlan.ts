import { Entity, PrimaryGeneratedColumn, Column, BaseEntity } from "typeorm";
import { Timestamp, UUID } from "typeorm/driver/mongodb/bson.typings";
@Entity()
export class MembershipPlan extends BaseEntity {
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
