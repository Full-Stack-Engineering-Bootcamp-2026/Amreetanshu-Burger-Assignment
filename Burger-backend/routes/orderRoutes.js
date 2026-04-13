const express = require("express");
const router = express.Router();
const {check, getOrders}=require("../controllers/orderController");

console.log("order route");

router.post("/check",check);
router.get("/",getOrders);
router.get("/test",(req,res)=>{
    console.log("Test hit ");
    res.send("Orders route proper");
})

module.exports =router;