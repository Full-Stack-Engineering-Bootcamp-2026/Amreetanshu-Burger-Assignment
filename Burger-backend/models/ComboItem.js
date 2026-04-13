const {DataTypes}= require("sequelize");
const sequelize = require("../utils/db")

const ComboItem = sequelize.define("ComboItem",{
    quantity:{
        type:DataTypes.INTEGER,
        allowNull:false,
        defaultValue:1
    }
});

module.exports = ComboItem;