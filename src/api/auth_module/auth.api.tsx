import apiClient from "../api_client";
import { ENDPOINTS } from "../endpoints";

export interface LoginRequest {
    username: string;
    password: string;
}

export interface LoginResponse {
    token: string;
}

export const loginApi = (payload: LoginRequest): Promise<LoginResponse> => {
    return apiClient.post(ENDPOINTS.AUTH.LOGIN, payload);
};
