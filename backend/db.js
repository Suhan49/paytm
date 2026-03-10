const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://suhanpatil:suhanpatil@cluster0.bjeyyqu.mongodb.net/paytm");

const userSchema = new mongoose.Schema({
    firstName : String,
    lastName : String,
    username : String,
    password : String
})

const accountSchema = new mongoose.Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    },
    balance : {
        type : Number,
        required : true
    } 
});

const Account = mongoose.model("Account",accountSchema)
const User = mongoose.model("User",userSchema)


module.exports = ({
    User,
    Account
})