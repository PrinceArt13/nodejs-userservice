import { DataSource } from 'typeorm';
import { join } from 'path';
import * as dotenv from "dotenv";

dotenv.config();

export default new DataSource({
    type: 'postgres',
    host: process.env.POSTGRES_HOST || 'localhost',
    port: 5432,
    username: process.env.DB_USER || 'user',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'user_service_db',
    schema: "public",
    entities: [join('./dist/entities', '**', '*.{ts,js}')],
    migrations: [join(__dirname, 'migrations/*.{ts,js}')],
});