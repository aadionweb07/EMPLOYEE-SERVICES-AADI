import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getEmployeeDetails }
from "../api/adminApi";
import { updateStatus }
from "../api/adminApi";
import Navbar from "../components/Navbar";
function EmployeeDetailsPage() {

    const { employeeId } = useParams();

    const [employee, setEmployee] =
        useState(null);

    useEffect(() => {

        loadEmployee();

    }, []);

    const loadEmployee = async () => {

        const response =
            await getEmployeeDetails(
                employeeId
            );

        setEmployee(
            response.data
        );
    };
const handleStatusUpdate =
async (status) => {

    try {

        await updateStatus(
            employee.employee_id,
            status
        );

        alert(
            `Status changed to ${status}`
        );

        loadEmployee();

    } catch (error) {

        alert(
            error.response?.data?.message
        );
    }
};
    if (!employee)
        return <h2>Loading...</h2>;

    return (
<> <Navbar />
        <div>

            <h1>
                Employee Details
            </h1>

            <p>
                ID:
                {employee.employee_id}
            </p>

            <p>
                Name:
                {employee.employee_name}
            </p>

            <p>
                Designation:
                {employee.designation}
            </p>

            <p>
                Grade:
                {employee.grade}
            </p>

            <p>
                Department:
                {employee.department}
            </p>

            <p>
                Status:
                {employee.status}
            </p>
<div>

<button
    onClick={() =>
      handleStatusUpdate(
        "APPROVED"
      )
    }
>
    Approve
</button>

<button
    onClick={() =>
      handleStatusUpdate(
        "REJECTED"
      )
    }
>
    Reject
</button>

</div>
        </div></>
        
    );
}

export default EmployeeDetailsPage;