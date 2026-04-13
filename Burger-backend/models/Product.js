const {DataTypes} = require("sequelize");
const sequelize = require("../utils/db");

const Product = sequelize.define( "Product",{
    name:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    price:{
        type:DataTypes.INTEGER,
        allowNull: false
    },
    category:{
        type: DataTypes.STRING

    },
    type:{

        type: DataTypes.STRING

    },

});

module.exports = Product;