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
        type: DataTypes.STRING,
        allowNull:false

    },
    type:{

        type: DataTypes.STRING,
        allowNull:false

    },

});

module.exports = Product;