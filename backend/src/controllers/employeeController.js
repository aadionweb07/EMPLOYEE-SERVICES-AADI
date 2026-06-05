const employeeService =
require('../services/employeeService');

const submitForm = async (
    req,
    res
) => {

    try {

        const result =
            await employeeService.submitForm(
                req.user.employeeId,
                req.body
            );

        res.status(201).json(result);

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getForm = async (
    req,
    res
) => {

    try {

        const result =
            await employeeService.getForm(
                req.user.employeeId
            );

        res.status(200).json(result);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const updateForm = async (
    req,
    res
) => {

    try {

        const result =
            await employeeService.updateForm(
                req.user.employeeId,
                req.body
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
    submitForm,
    getForm,
    updateForm
};