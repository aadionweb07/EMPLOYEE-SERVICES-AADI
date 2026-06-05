import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getForm } from "../api/employeeApi";
import Navbar from "../components/Navbar";
function EmployeeDashboard() {

    const [employee, setEmployee] =
        useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {

        try {

            const response =
                await getForm();

            setEmployee(
                response.data
            );

        } catch (error) {

            console.error(error);
        }
    };

    const logout = () => {

        localStorage.clear();

        navigate("/login");
    };

    return (
<><Navbar />
        <div>

            <h1>
                Employee Dashboard
            </h1>

            {employee && (

                <>
                    <p>
                        Employee ID:
                        {employee.employee_id}
                    </p>

                    <p>
                        Status:
                        {employee.status}
                    </p>
                </>
            )}

            <button
                onClick={() =>
                    navigate("/employee/form")
                }
            >
                View Form
            </button>

            <button
                onClick={logout}
            >
                Logout
            </button>

        </div></>
    );
}

export default EmployeeDashboard;