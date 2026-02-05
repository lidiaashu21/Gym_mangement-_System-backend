import { DataSource } from "typeorm";
import * as dotenv from "dotenv";
import path = require("path");
import * as mysql from "mysql2"; // Corrected import
import { Admin } from "../entities/Admin";
import { User } from "../entities/User";
import { Attendance } from "../entities/Attendance";
import { DietItem } from "../entities/Dietitem";
import { DietPlan } from "../entities/Dietplan";
import { Equipment } from "../entities/Equipment";
import { Item } from "../entities/Item";
import { Member } from "../entities/Member";
import { MembershipPlan } from "../entities/MembershipPlan";
import { Payment } from "../entities/Payment";
import { Schedule } from "../entities/Schedule";
import { Subscription } from "../entities/Subscription";
import { Trainer } from "../entities/Trainer";
import { WorkoutPlan } from "../entities/Workoutplan";
import { WorkoutSession } from "../entities/WorkoutSession";
dotenv.config();

const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || "3306"),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true,
  logging: true,
  entities: [
    Admin,
    User,
    Attendance,
    DietItem,
    DietPlan,
    Equipment,
    Item,
    Member,
    MembershipPlan,
    Payment,
    Schedule,
    Subscription,
    Trainer,
    WorkoutPlan,
    WorkoutSession,
  ],
  migrations: [path.join(__dirname, "../migrations/*.{js,ts}")],

  driver: mysql,
});

export default AppDataSource;
