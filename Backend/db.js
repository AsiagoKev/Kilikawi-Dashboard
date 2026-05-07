const { Pool } = require("pg");

/*
 PostgreSQL connection
*/
const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "kilikawi_db",
    password: "1234",
    port: 5432
});

module.exports = pool;