const mongoose = require('mongoose');



ownerSchema =  mongoose.Schema({
    username:String,  
    password: String,                                   
    email:String,
    products:{
        type: Array,
        default: [],
    },
    fullname: {
        type: String,
        required: true,
        minLength:3,
        trim:true,
    },
    isAdmin: Boolean,
    picture: String,
    gstno: String,
})


const user = mongoose.model('user',ownerSchema);

module.exports = user;