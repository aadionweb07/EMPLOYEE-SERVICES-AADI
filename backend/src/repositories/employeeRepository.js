const pool = require('../config/db');

const getByEmployeeId = async (employeeId) => {
    const [rows] = await pool.execute(
        `SELECT * FROM employee_data_collection
         WHERE employee_id = ?`,
        [employeeId]
    );

    return rows[0];
};

const createEmployeeData = async (data) => {

    await pool.execute(
        `INSERT INTO employee_data_collection
        (
            employee_id,
            employee_name,
            designation,
            grade,
            department,
            status
        )
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            data.employeeId,
            data.employeeName,
            data.designation,
            data.grade,
            data.department,
            'PENDING'
        ]
    );
};

const updateEmployeeData = async (data) => {

    await pool.execute(
        `UPDATE employee_data_collection
        SET employee_name = ?,
            designation = ?,
            grade = ?,
            department = ?,
            status = 'PENDING'
        WHERE employee_id = ?`,
        [
            data.employeeName,
            data.designation,
            data.grade,
            data.department,
            data.employeeId
        ]
    );
};

module.exports = {
    getByEmployeeId,
    createEmployeeData,
    updateEmployeeData
};