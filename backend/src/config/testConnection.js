const pool = require('./db');

async function testConnection() {
    try {
        const connection = await pool.getConnection();

        console.log('Database connected');

        connection.release();
    } catch (err) {
        console.error(err);
    }
}

testConnection();