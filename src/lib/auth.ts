import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins"
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_DB_URI as string);
const db = client.db("cater-pro");

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "customer",
        // Client theke role pathano jabe na - user nije role set korte parbe na.
        input: false,
      },
      // Admin manager account deactivate korle true hoy - access bondho।
      disabled: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  plugins: [
        jwt(), 
    ],
  // Note: session cookieCache bondho rakha hoyeche - role change (admin theke)
  // sathe sathe apply howar jonno. JWT plugin alada, seta ekhono ache.
  database: mongodbAdapter(db, { client }),
});
