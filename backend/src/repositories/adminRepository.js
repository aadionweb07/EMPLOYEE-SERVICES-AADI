const pool = require('../config/db');

const getAllEmployees = async () => {

    const [rows] = await pool.execute(
        `SELECT
            employee_id,
            employee_name,
            status
         FROM employee_data_collection`
    );

    return rows;
};

const getEmployeeDetails = async (
    employeeId
) => {

    const [rows] = await pool.execute(
        `SELECT *
         FROM employee_data_collection
         WHERE employee_id = ?`,
        [employeeId]
    );

    return rows[0];
};

const updateStatus = async (
    employeeId,
    status
) => {

    await pool.execute(
        `UPDATE employee_data_collection
         SET status = ?
         WHERE employee_id = ?`,
        [status, employeeId]
    );
};

module.exports = {
    getAllEmployees,
    getEmployeeDetails,
    updateStatus
};