const mongoose = require("mongoose")

const todoSchema = new mongoose.Schema({
    title:{
        type:String,
        trim:true,
    },
    description:{
        type:String,
        trim:true
    }
},{timestamps:true})

const todo = mongoose.model("Todo",TodoSchema)
module.exports = todo