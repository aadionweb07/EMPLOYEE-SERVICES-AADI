import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.clear();

        navigate("/login");
    };

    const role =
        localStorage.getItem("role");

    return (

        <nav className="navbar navbar-dark bg-dark px-3">

            <span className="navbar-brand">
                Employee Portal
            </span>

            <div>

                {
                    role === "ADMIN" &&

                    <Link
                        className="btn btn-light me-2"
                        to="/admin"
                    >
                        Dashboard
                    </Link>
                }

                {
                    role === "EMPLOYEE" &&

                    <Link
                        className="btn btn-light me-2"
                        to="/employee"
                    >
                        Dashboard
                    </Link>
                }

                <button
                    className="btn btn-danger"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

        </nav>
    );
}

export default Navbar;