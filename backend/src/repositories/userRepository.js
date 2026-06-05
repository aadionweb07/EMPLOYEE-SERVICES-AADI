const pool = require('../config/db');

const findByEmployeeId = async (employeeId) => {
    const [rows] = await pool.execute(
        'SELECT * FROM users WHERE employee_id = ?',
        [employeeId]
    );

    return rows[0];
};

const createUser = async (user) => {
    const { employeeId, password, role } = user;

    await pool.execute(
        `INSERT INTO users
        (employee_id, employee_password, role)
        VALUES (?, ?, ?)`,
        [employeeId, password, role]
    );
};

module.exports = {
    findByEmployeeId,
    createUser
};