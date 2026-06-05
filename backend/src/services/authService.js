const bcrypt = require('bcryptjs');
const userRepository = require('../repositories/userRepository');
const jwt = require('jsonwebtoken');
const registerEmployee = async (employeeId, password) => {

    const existingUser =
        await userRepository.findByEmployeeId(employeeId);

    if (existingUser) {
        throw new Error('Employee already exists');
    }

    const hashedPassword =
        await bcrypt.hash(password, 10);

    await userRepository.createUser({
        employeeId,
        password: hashedPassword,
        role: 'EMPLOYEE'
    });

    return {
        message: 'Employee registered successfully'
    };
};
const login = async (employeeId, password) => {

    const user =
        await userRepository.findByEmployeeId(employeeId);

    if (!user) {
        throw new Error('Invalid credentials');
    }

    const isValid =
        await bcrypt.compare(
            password,
            user.employee_password
        );

    if (!isValid) {
        throw new Error('Invalid credentials');
    }

    const token = jwt.sign(
        {
            employeeId: user.employee_id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN
        }
    );

    return {
        token,
        employeeId: user.employee_id,
        role: user.role
    };
};

module.exports = {
    registerEmployee,
    login
};