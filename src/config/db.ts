import { Pool } from "pg";
import dotenv from "dotenv";
//for databse connection
dotenv.config();

export const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
});


//table create query from here i created table from here for weather data

// CREATE TABLE IF NOT EXISTS weather_data (
//     id SERIAL PRIMARY KEY,
//     city VARCHAR(100) NOT NULL,
//     temperature FLOAT NOT NULL,
//     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// );