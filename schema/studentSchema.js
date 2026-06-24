const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
    },
    email:{
        type:String,
        lowercase:true,
        trim:true,
    },
    college:{
        location:{
            type:String
        },
        category:{
            type:String,
            enum:["govt","private","semi-govt"]
        }
    },
    courses:[
        {
            category:{type:String, required:true},
            faculty:{type:String, required:true, trim:true}
        }
    ]
},{timestamps:true})

const student = mongoose.model("student", studentSchema)
module.exports = student