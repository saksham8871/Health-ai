import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import dotenv from 'dotenv'
dotenv.config(); 

if (!process.env.MONGO_URI) {
  throw new Error(" MONGO_URI is not defined in .env");
}


const client = new MongoClient(process.env.MONGO_URI);
await client.connect();

console.log(" MongoDB connected (Better Auth)");

const db = client.db();



export const auth = betterAuth({
    database: mongodbAdapter(db, { client }),
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL, 

    trustedOrigins: [
        "http://localhost:5173" 
    ],

    emailAndPassword: {
        enabled: true,
    },
});
