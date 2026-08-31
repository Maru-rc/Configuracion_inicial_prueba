import { Sequelize } from "sequelize";
import dotenv from 'dotenv';

dotenv.config();

const sequelize = new Sequelize(
    process.env.POSTGRES_DB as string,
    process.env.DB_USER as string,
    process.env.DB_PASSWORD as string,
    {
        host: process.env.POSTGRES_HOST || "db",
        port: parseInt(process.env.POSTGRES_PORT || "5432", 10),
        dialect: "postgres",
        logging: false,
    }
);

export default sequelize;