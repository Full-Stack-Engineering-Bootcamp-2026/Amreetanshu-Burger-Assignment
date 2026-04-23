const Product = require("../models/Product");

const COMBOS = [
  {
    name: "Party Combo",
    items: ["Chicken Burger", "French Fries Large", "Pepsi 600ml", "Chicken Nuggets"],
    price: 499
  },
  {
    name: "Wrap Combo",
    items: ["Veg Wrap", "French Fries Regular", "Cold Coffee"],
    price: 279
  },
  {
    name: "Snack Combo",
    items: ["French Fries Regular", "Garlic Bread", "Coke 500ml"],
    price: 229
  },
  {
    name: "Veg Burger Combo",
    items: ["Paneer Burger", "Coke 500ml"],
    price: 199
  },
  {
    name: "Chicken Burger Combo",
    items: ["Chicken Burger", "Pepsi 600ml"],
    price: 249
  }
];

const optimizeOrder = async (items) => {
  let cart = {};
  let productMap = {};
  let optimizedTotal = 0;
  let appliedCombos = [];

  
  for (let item of items) {
    const product = await Product.findByPk(item.productId);
    if (!product) throw new Error("Invalid product");

    cart[item.productId] = (cart[item.productId] || 0) + item.quantity;

    productMap[item.productId] = {
      name: product.name,
      price: product.price
    };
  }

  
  let remainingCart = [];

  for (let productId in cart) {
    for (let i = 0; i < cart[productId]; i++) {
      remainingCart.push({
        name: productMap[productId].name,
        price: productMap[productId].price
      });
    }
  }

  
  for (let combo of COMBOS) {
    while (true) {
      let canApply = true;
      let tempCart = [...remainingCart];
      let matchedIndices = [];

      for (let requiredItem of combo.items) {
        const idx = tempCart.findIndex(
          item => item && item.name === requiredItem
        );

        if (idx === -1) {
          canApply = false;
          break;
        }

        matchedIndices.push(idx);
        tempCart[idx] = null;
      }

      if (canApply) {
        optimizedTotal += combo.price;

        appliedCombos.push({
          name: combo.name,
          price: combo.price,
          items: combo.items
        });

        remainingCart = remainingCart.filter(
          (_, idx) => !matchedIndices.includes(idx)
        );
      } else {
        break;
      }
    }
  }

  
  for (let item of remainingCart) {
    if (item) {
      optimizedTotal += item.price;
    }
  }

  return {
    optimizedTotal,
    appliedCombos
  };
};

module.exports = optimizeOrder;