import {
    useEffect,
    useState
} from "react";

import {
    getForm,
    submitForm,
    updateForm
} from "../api/employeeApi";
import Navbar from "../components/Navbar";
function EmployeeFormPage() {

    const [form, setForm] =
        useState({
            employeeName: "",
            designation: "",
            grade: "",
            department: ""
        });

    const [status, setStatus] =
        useState(null);

    useEffect(() => {
        loadForm();
    }, []);

    const loadForm = async () => {

        const response =
            await getForm();

        if (
            response.data.exists === false
        ) {
            return;
        }

        setStatus(
            response.data.status
        );

        setForm({
            employeeName:
                response.data.employee_name,
            designation:
                response.data.designation,
            grade:
                response.data.grade,
            department:
                response.data.department
        });
    };

    const handleChange =
    (e) => {

        setForm({
            ...form,
            [e.target.name]:
            e.target.value
        });
    };

    const handleSubmit =
    async () => {

        try {

            if (!status) {

                await submitForm(form);

            } else {

                await updateForm(form);
            }

            alert("Saved");

            loadForm();

        } catch (error) {

            alert(
                error.response?.data?.message
            );
        }
    };

    const readOnly =
        status === "PENDING" ||
        status === "APPROVED";

    return (
<> <Navbar />
        <div>

            <h1>
                Employee Form
            </h1>

            <p>
                Status:
                {status || "NEW"}
            </p>

            <input
                name="employeeName"
                value={form.employeeName}
                onChange={handleChange}
                disabled={readOnly}
                placeholder="Name"
            />

            <input
                name="designation"
                value={form.designation}
                onChange={handleChange}
                disabled={readOnly}
                placeholder="Designation"
            />

            <input
                name="grade"
                value={form.grade}
                onChange={handleChange}
                disabled={readOnly}
                placeholder="Grade"
            />

            <input
                name="department"
                value={form.department}
                onChange={handleChange}
                disabled={readOnly}
                placeholder="Department"
            />

            {!readOnly && (

                <button
                    onClick={handleSubmit}
                >
                    Save
                </button>

            )}

        </div></>
    );
}

export default EmployeeFormPage;