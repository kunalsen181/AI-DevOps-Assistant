import api from "./api"

export async function getProfile() {
    const response = await api.get("/user/profile");
    return response.data;
}