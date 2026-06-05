import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { register } from "../api/authApi";

function RegisterPage() {

    const navigate = useNavigate();

    const [employeeId, setEmployeeId] =
        useState("");

    const [password, setPassword] =
        useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await register({
                employeeId,
                password
            });

            alert(
                "Registration successful"
            );

            navigate("/login");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Registration failed"
            );
        }
    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-4">

                    <div className="card">

                        <div className="card-body">

                            <h2 className="mb-4">
                                Register
                            </h2>

                            <form
                                onSubmit={handleSubmit}
                            >

                                <div className="mb-3">

                                    <input
                                        className="form-control"
                                        placeholder="Employee ID"
                                        value={employeeId}
                                        onChange={(e) =>
                                            setEmployeeId(
                                                e.target.value
                                            )
                                        }
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(
                                                e.target.value
                                            )
                                        }
                                        required
                                    />

                                </div>

                                <button
                                    className="btn btn-primary w-100"
                                    type="submit"
                                >
                                    Register
                                </button>

                            </form>

                            <div className="mt-3">

                                <Link to="/login">
                                    Already have an account?
                                    Login
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default RegisterPage;