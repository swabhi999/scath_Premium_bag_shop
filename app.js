const express = require("express");
const app = express();

const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const path = require("path");
const bcrypt = require("bcrypt"); //hashing

// Importing the routers
const ownerRouter = require("./routes/ownerRouter");
const userRouter = require("./routes/userRouter");
const productRouter = require("./routes/prodcuctRouter");
const db = require("./config/mongoose-connection");

// Setting up the routers
app.use('/owners', ownerRouter);
app.use('/users', userRouter);
app.use('/products', productRouter);

app.set("view engine", "ejs");
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));



app.get('/',(req,res)=>{
    res.send('Hello World!');
})


app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});