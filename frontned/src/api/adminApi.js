import axios from "axios";

const API_URL =
    "https://employee-services-0akb.onrender.com/api/admin";

const getAuthConfig = () => ({
    headers: {
        Authorization:
            `Bearer ${localStorage.getItem("token")}`
    }
});

export const getEmployees = () =>
    axios.get(
        `${API_URL}/employees`,
        getAuthConfig()
    );

export const getEmployeeDetails = (
    employeeId
) =>
    axios.get(
        `${API_URL}/employees/${employeeId}`,
        getAuthConfig()
    );

export const updateStatus = (
    employeeId,
    status
) =>
    axios.put(
        `${API_URL}/employees/${employeeId}/status`,
        { status },
        getAuthConfig()
    );