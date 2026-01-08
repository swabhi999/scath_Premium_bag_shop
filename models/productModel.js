const mongoose = require('mongoose');

// PORDUCT

// name --- string
// image --string
// discount price
// price 
// bg-color
// text-color


userShcema =  mongoose.Schema({
    name: String,
    password: String,

    discountPrice:{
        type:Number,
        default:0,
    },
    price:Number,
    bgColor: String,
    textColor: String,
    image: String,
   
})
product = mongoose.model('product',userShcema);

module.exports = product;