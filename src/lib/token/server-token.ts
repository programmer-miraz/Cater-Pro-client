import { headers } from "next/headers";
import { auth } from "../auth";

export const getServerJwtToken = async () => {
  const response = await auth.api.getToken({
    headers: await headers(),
  });
    console.log("JWT Response:", response);
   const token =response?.token
   console.log(token);
  return token;
};