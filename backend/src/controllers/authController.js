const authService = require('../services/authService');

const registerEmployee = async (req, res) => {
    try {
        const { employeeId, password } = req.body;

        const result =
            await authService.registerEmployee(
                employeeId,
                password
            );

        res.status(201).json(result);

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};
const login = async (req, res) => {

    try {

        const { employeeId, password } = req.body;

        const result =
            await authService.login(
                employeeId,
                password
            );

        return res.status(200).json(result);

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: error.message
        });
    }
};
module.exports = {
    registerEmployee,
    login
};