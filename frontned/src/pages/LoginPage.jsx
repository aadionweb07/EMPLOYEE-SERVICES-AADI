import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login }
from "../api/authApi";

function LoginPage() {

    const navigate =
        useNavigate();

    const [employeeId,
        setEmployeeId] =
        useState("");

    const [password,
        setPassword] =
        useState("");

    const handleSubmit =
    async (e) => {

        e.preventDefault();

        try {

            const response =
            await login({
                employeeId,
                password
            });

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "role",
                response.data.role
            );

            if (
                response.data.role
                === "ADMIN"
            ) {

                navigate("/admin");

            } else {

                navigate("/employee");
            }

        } catch (error) {

            alert(
                error.response
                ?.data?.message
            );
        }
    };

    return (
        <form
          onSubmit={handleSubmit}
        >

            <input
                value={employeeId}
                onChange={(e)=>
                setEmployeeId(
                  e.target.value
                )}
                placeholder="Employee ID"
            />

            <input
                type="password"
                value={password}
                onChange={(e)=>
                setPassword(
                  e.target.value
                )}
                placeholder="Password"
            />

            <button type="submit">
                Login
            </button>

        </form>
    );
}

export default LoginPage;