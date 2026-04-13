const {Sequelize} = require("sequelize");

const sequelize = new Sequelize(
    "Weekendburger",
    "root",
    "Root@1234",

    {
        host: "localhost",
        dialect: "mysql"
    }
);

module.exports = sequelize;