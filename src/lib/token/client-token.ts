import { authClient } from "../auth-client";


export const getClientToken = async () => {
    const { data, error } = await authClient.token();



    if (error || !data) {
        throw new Error("Failed to get JWT token");
    }

    return data.token;
};