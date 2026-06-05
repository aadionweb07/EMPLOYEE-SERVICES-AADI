const express = require('express');

const router = express.Router();

const adminController =
require('../controllers/adminController');

router.get(
    '/employees',
    adminController.getAllEmployees
);

router.get(
    '/employees/:employeeId',
    adminController.getEmployeeDetails
);

router.put(
    '/employees/:employeeId/status',
    adminController.updateStatus
);

module.exports = router;