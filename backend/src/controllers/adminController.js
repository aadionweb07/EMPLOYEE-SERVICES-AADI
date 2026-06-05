const adminService =
require('../services/adminService');

const getAllEmployees = async (
    req,
    res
) => {

    try {

        const result =
            await adminService.getAllEmployees();

        res.status(200).json(result);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getEmployeeDetails = async (
    req,
    res
) => {

    try {

        const { employeeId } = req.params;

        const result =
            await adminService.getEmployeeDetails(
                employeeId
            );

        res.status(200).json(result);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateStatus = async (
    req,
    res
) => {

    try {

        const { employeeId } = req.params;
        const { status } = req.body;

        const result =
            await adminService.updateStatus(
                employeeId,
                status
            );

        res.status(200).json(result);

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getAllEmployees,
    getEmployeeDetails,
    updateStatus
};