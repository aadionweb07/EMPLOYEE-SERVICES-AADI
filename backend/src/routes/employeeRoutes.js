const express = require('express');

const router =
express.Router();

const employeeController =
require('../controllers/employeeController');

router.post(
    '/form',
    employeeController.submitForm
);

router.get(
    '/form',
    employeeController.getForm
);
router.put(
    '/form',
    employeeController.updateForm
);
module.exports = router;