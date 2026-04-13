const Product = require("../models/Product");
const Sequelize = require("sequelize");
const Op = Sequelize.Op;

const getProducts = async(req,res)=>{
    try{

        
        const{type,category,search} =req.query;

        let filter ={};

        if(type){
            filter.type=type;
        }

        if(category){
            filter.category =category;
        }

        if(search){
            filter.name ={
                [Op.like]: `%${search}%`
            };
        }

        console.log("Final Filters:",filter)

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