const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server running'
    });
});

app.use('/api/auth', authRoutes);
const authenticate =
require('./middlewares/authMiddleware');

app.get(
    '/api/protected',
    authenticate,
    (req, res) => {

        res.json({
            message: 'Access granted',
            user: req.user
        });
    }
);

const authorize =
require('./middlewares/roleMiddleware');
app.get(
    '/api/admin/test',
    authenticate,
    authorize('ADMIN'),
    (req, res) => {

        res.json({
            message: 'Admin access granted'
        });
    }
);

const employeeRoutes =
require('./routes/employeeRoutes');
app.use(
    '/api/employee',
    authenticate,
    employeeRoutes
);

const adminRoutes =
require('./routes/adminRoutes');

const authorizeadmin =
require('./middlewares/roleMiddleware');

app.use(
    '/api/admin',
    authenticate,
    authorizeadmin('ADMIN'),
    adminRoutes
);
module.exports = app;