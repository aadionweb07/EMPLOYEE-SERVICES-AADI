const employeeRepository =
require('../repositories/employeeRepository');

const submitForm = async (
    employeeId,
    payload
) => {

    const existing =
        await employeeRepository.getByEmployeeId(
            employeeId
        );

    if (existing) {
        throw new Error(
            'Form already exists'
        );
    }

    await employeeRepository.createEmployeeData({
        employeeId,
        ...payload
    });

    return {
        message:
        'Form submitted successfully'
    };
};

const getForm = async (
    employeeId
) => {

    const data =
        await employeeRepository.getByEmployeeId(
            employeeId
        );

    if (!data) {

        return {
            exists: false
        };
    }

    return data;
};
const updateForm = async (
    employeeId,
    payload
) => {

    const existing =
        await employeeRepository.getByEmployeeId(
            employeeId
        );

    if (!existing) {
        throw new Error(
            'Form not found'
        );
    }

    if (
        existing.status !== 'REJECTED'
    ) {

        throw new Error(
            `Cannot edit form when status is ${existing.status}`
        );
    }

    await employeeRepository.updateEmployeeData({
        employeeId,
        ...payload
    });

    return {
        message:
        'Form updated successfully'
    };
};
module.exports = {
    submitForm,
    getForm,
    updateForm
};