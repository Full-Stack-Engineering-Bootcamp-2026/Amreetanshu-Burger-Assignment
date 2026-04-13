const{DataTypes} = require("sequelize");
const sequelize = require("../utils/db");

const Combo = sequelize.define("Combo",{

    name:{
        type: DataTypes.STRING,
        allowNull:false

    },
    price:{
        type: DataTypes.INTEGER,
        allowNull:false
    }

}
);

module.exports =Combo;