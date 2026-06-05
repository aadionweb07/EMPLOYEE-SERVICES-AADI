import { useEffect, useState } from "react";
import { getEmployees } from "../api/adminApi";
import { useNavigate } from "react-router-dom";
import StatusBadge from "../components/StatusBadge"
import Navbar from "../components/Navbar";

function AdminDashboard() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const response = await getEmployees();

      setEmployees(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <><Navbar /><div>
      <h1>Admin Dashboard</h1>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.employee_id}>
              <td>{employee.employee_id}</td>
              <td>{employee.employee_name}</td>
              <td>
    <StatusBadge
        status={employee.status}
    />
</td>

              <td>
                <button
                  onClick={() =>
                    navigate(`/admin/employee/${employee.employee_id}`)
                  }
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div></>
  );
}

export default AdminDashboard;
