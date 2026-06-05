import { useNavigate } from "react-router-dom";

function HomePage() {

    const navigate = useNavigate();

    return (

        <div
            className="d-flex justify-content-center align-items-center vh-100"
        >

            <div
                className="text-center p-5 shadow rounded"
            >

                <h1 className="mb-4">
                    Employee Portal
                </h1>

                <button
                    className="btn btn-primary btn-lg me-3"
                    onClick={() =>
                        navigate("/login")
                    }
                >
                    Login
                </button>

                <button
                    className="btn btn-success btn-lg"
                    onClick={() =>
                        navigate("/register")
                    }
                >
                    Register
                </button>

            </div>

        </div>
    );
}

export default HomePage;