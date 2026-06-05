import axios from "axios";

const API_URL =
    "https://employee-services-0akb.onrender.com/api/employee";

const getAuthConfig = () => ({
    headers: {
        Authorization:
            `Bearer ${localStorage.getItem("token")}`
    }
});

export const getForm = () =>
    axios.get(
        `${API_URL}/form`,
        getAuthConfig()
    );

export const submitForm = (data) =>
    axios.post(
        `${API_URL}/form`,
        data,
        getAuthConfig()
    );

export const updateForm = (data) =>
    axios.put(
        `${API_URL}/form`,
        data,
        getAuthConfig()
    );