const express = require("express");
const router = express.Router();
const {check}=require("../controllers/orderController");

router.post("/check",check);

module.exports =router;