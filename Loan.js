const mongoose = require("mongoose");

const loanSchema = new mongoose.Schema(
{
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    amount:{
        type:Number,
        required:true
    },

    months:{
        type:Number,
        required:true
    },

    status:{
        type:String,
        default:"Pending"
    }
},
{
    timestamps:true
}
);

module.exports = mongoose.model("Loan",loanSchema);