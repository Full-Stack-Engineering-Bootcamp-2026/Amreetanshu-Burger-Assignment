const Combo = require("../models/Combo");
const Product = require("../models/Product")

const optimizeOrder = async(items)=>{
    let cart={};

    items.forEach(item =>{
        cart[item.productId] = item.quantity;
    });

    const combos = await Combo.findAll({
        include:{
            model:Product
        }
    });

    let optimizedTotal =0;
    let appliedCombos =[];

    for(let combo of combos){
        let Applied =true;

        while(Applied){
            for(let product of combo.Products){ //check th table
                const requiredQty =product.ComboItem.quantity;

                if(!cart[product.id] || cart[product.id]<requiredQty){
                    Applied =false;
                    break;
                }
            }

          if(!Applied) break;  

          optimizedTotal += combo.price;
          appliedCombos.push(combo.name);

          for(let product of combo.Products){
            const requiredQty =product.ComboItem.quantity;
            cart[product.id] -=requiredQty;
          }
        }
    }

    for(let productId in cart){
        if(cart[productId]>0){
            const product =await Product.findByPk(productId);
            optimizedTotal +=product.price* cart[productId];
        }
    }
    return {optimizedTotal,appliedCombos};
};

module.exports = optimizeOrder;