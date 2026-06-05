import {
    Routes,
    Route
} from "react-router-dom";
import EmployeeDetailsPage
from "../pages/EmployeeDetailsPage";
import LoginPage
from "../pages/LoginPage";

import HomePage
from "../pages/HomePage";

import RegisterPage
from "../pages/RegisterPage";

import EmployeeDashboard
from "../pages/EmployeeDashboard";

import AdminDashboard
from "../pages/AdminDashboard";

import ProtectedRoute
from "../components/ProtectedRoute";
import EmployeeFormPage
from "../pages/EmployeeFormPage";
function AppRoutes() {

    return (

        <Routes>

            <Route
                path="/login"
                element={<LoginPage />}
            />

            <Route
                path="/register"
                element={<RegisterPage />}
            />
<Route
    path="/admin/employee/:employeeId"
    element={
        <ProtectedRoute role="ADMIN">
            <EmployeeDetailsPage />
        </ProtectedRoute>
    }
/>
<Route
    path="/employee/form"
    element={
        <ProtectedRoute role="EMPLOYEE">
            <EmployeeFormPage />
        </ProtectedRoute>
    }
/>
            <Route
                path="/employee"
                element={
                    <ProtectedRoute
                        role="EMPLOYEE"
                    >
                        <EmployeeDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/admin"
                element={
                    <ProtectedRoute
                        role="ADMIN"
                    >
                        <AdminDashboard />
                    </ProtectedRoute>
                }
            />
<Route
    path="/"
    element={<HomePage />}
/>
        </Routes>
        
        
    );
}

export default AppRoutes;