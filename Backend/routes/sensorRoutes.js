const express = require("express");
const router = express.Router();
const pool = require("../db");

/* LOGIN */
router.post("/login", async (req,res)=>{

    const { email,password } = req.body;

    const result = await pool.query(
        `
        SELECT * FROM users
        WHERE email=$1 AND password=$2
        `,
        [email,password]
    );

    if(result.rows.length > 0){
        res.json({success:true});
    }else{
        res.json({success:false});
    }
});

/* LATEST SENSOR DATA */
router.get("/latest", async(req,res)=>{

    const result = await pool.query(
        `
        SELECT * FROM sensor_logs
        ORDER BY timestamp DESC
        LIMIT 1
        `
    );

    res.json(result.rows[0]);
});

/* HISTORY */
router.get("/history", async(req,res)=>{

    const result = await pool.query(
        `
        SELECT * FROM sensor_logs
        ORDER BY timestamp ASC
        `
    );

    res.json(result.rows);
});

module.exports = router;