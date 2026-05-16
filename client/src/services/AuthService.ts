import type { RegisterPayload } from "../interfaces/AuthInterface"
import AxiosInstance from "./AxiosInstance"

const AuthService = {
    login: async (data: { username: string; password: string }) => {
        try {
            const response = await AxiosInstance.post('/auth/login', data);
            return response;
        } catch (error) {
            throw error;
        }
    },
    register: async (data: RegisterPayload) => {
        try {
            const response = await AxiosInstance.post('/auth/register', data);
            return response;
        } catch (error) {
            throw error;
        }
    },
    loadRegisterGenders: async () => {
        try {
            const response = await AxiosInstance.get('/auth/register-genders');
            return response;
        } catch (error) {
            throw error;
        }
    },
    logout: async () => {
        try {
            const response = await AxiosInstance.post('/auth/logout');
            return response;
        } catch (error) {
            throw error;
        }
    },
    me: async () => {
        try {
            const response = await AxiosInstance.get('/auth/me');
            return response;
        } catch (error) {
            throw error;
        }
    },
}

export default AuthService