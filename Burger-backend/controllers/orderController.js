const Product = require("../models/Product");
const Order = require("../models/Order");
const OrderItem= require("../models/OrderItem");
const Combo =require("../models/Combo");
const ComboItem=require("../models/ComboItem");
const optimizeOrder = require("../services/OptimiseService");


const check = async(req,res)=>{

    try{
        const{name,email,items}=req.body;

        let actualAmount =0;
        for(let item of items){
            const product = await Product.findByPk(item.productId);
            if(!product){
                return res.status(404).json({message:"Product not found"});
            }
         actualAmount += product.price*item.quantity;
        }

     const {optimizedTotal,appliedCombos} =await optimizeOrder(items);

     const order = await Order.create({
        name,
        email,
        actualAmount,
        optimizedAmount:optimizedTotal, //temperory need to change it
        appliedCombos,
     });

     for(let item of items){
        await OrderItem.create({
            orderId:order.id,
            productId:item.productId,
            quantity:item.quantity
        });
     }

     res.json({
        message:"order Created",
        actualAmount,
        optimizedAmount:optimizedTotal,
        appliedCombos
     });
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Something went off"});
    }

			 

};

const getOrders = async (req, res) => {			
        try {			
        const orders = await Order.findAll({			
        order: [["createdAt", "DESC"]]	
        });			
                    
        res.json(orders);			
        } catch (err) {			
        console.log(err);			
        res.status(500).json({ error: "Error fetching orders" });			
        }			
    };		

module.exports ={check,getOrders};