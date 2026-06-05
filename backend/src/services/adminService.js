const adminRepository =
require('../repositories/adminRepository');

const getAllEmployees = async () => {

    return await adminRepository
        .getAllEmployees();
};

const getEmployeeDetails = async (
    employeeId
) => {

    return await adminRepository
        .getEmployeeDetails(employeeId);
};

const updateStatus = async (
    employeeId,
    status
) => {

    const allowedStatuses = [
        'PENDING',
        'REJECTED',
        'APPROVED'
    ];

    if (
        !allowedStatuses.includes(status)
    ) {
        throw new Error(
            'Invalid status'
        );
    }

    await adminRepository.updateStatus(
        employeeId,
        status
    );

    return {
        message:
        `Status updated to ${status}`
    };
};

module.exports = {
    getAllEmployees,
    getEmployeeDetails,
    updateStatus
};