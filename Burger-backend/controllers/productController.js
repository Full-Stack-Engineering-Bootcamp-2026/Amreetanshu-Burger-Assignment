const Product = require("../models/Product");

const getProducts = async(req,res)=>{
    try{

        console.log("hiit products")
        const{type,category} =req.query;

        let filter ={};

        if(type){
            filter.type=type;
        }

        if(category){
            filter.category =category;
        }

        const products = await Product.findAll({
            where:filter
        });

        res.json(products);
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Error fetching products"});
    }
};

module.exports ={ getProducts };