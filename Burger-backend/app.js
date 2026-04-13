const express = require("express");
const cors = require("cors");
const sequelize = require("./utils/db");
const Product = require("./models/Product");
const Combo = require("./models/Combo");
const ComboItem = require("./models/ComboItem");
const Order = require("./models/Order");
const OrderItem = require("./models/OrderItem");
const orderRoutes = require("./routes/orderRoutes");
const productRoutes =require("./routes/productRoutes");

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/products",productRoutes);
console.log("Mounting order route");
app.use("/api/orders",orderRoutes);

app.get("/",(req,res)=>{
    res.send("Weekend Burgers Running");
})

Combo.belongsToMany(Product,{through: ComboItem});
Product.belongsToMany(Combo,{through:ComboItem});

Order.belongsToMany(Product,{through:OrderItem});
Product.belongsToMany(Order,{through:OrderItem});



sequelize.sync().then(()=>{console.log("Db running , Table created")}).catch(
    ()=>{console.log("error occured db side")}
)

const PORT = 5000;

app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);
})