const {DataTypes}= require("sequelize");
const sequelize = require("../utils/db");

const Order = sequelize.define("Order",{
    name:{
        type: DataTypes.STRING,
        allowNull:false
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false

    },
    actualAmount:{
        type:DataTypes.INTEGER,
        allowNull:false

    },
    optimizedAmount:{
        type:DataTypes.INTEGER,
        allowNull:false


    },
    appliedCombos:{
        type:DataTypes.JSON
    }
});

module.exports = Order;