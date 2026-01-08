const mongoose = require('mongoose')
const config = require('config')
const dbgr = require("debug")("development:mongoose")


mongoose.connect(`${config.get("MONGODB_URI")}/scathPremiumBagShop`)
.then(()=>{
    dbgr('MongoDB connected successfully');
})
.catch((err)=>{
    dbgr('MongoDB connection failed',err);
});

module.exports = mongoose.connection;