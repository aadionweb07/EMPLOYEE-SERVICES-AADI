import axios from "axios";

const API_URL = "https://employee-services-0akb.onrender.com/api/auth";

export const register = (data) => {
    return axios.post(
        `${API_URL}/register`,
        data
    );
};

export const login = (data) => {
    return axios.post(
        `${API_URL}/login`,
        data
    );
};