const mongoose = require('mongoose')

const firstSchema = mongoose.Schema({
    name:{
        type:String, 
        required:true,
        trim:true,
        // minlength:[2,"error thrown"]
    },
    age:{
        type:Number
    },
    phone:{
        type:String, 
        required:true,
        trim:true
    }
})

const FirstSchema = mongoose.model("firstSchema", firstSchema)
module.exports  = FirstSchema





// const mongoose = require('mongoose')

// const studentSchema = new mongoose.Schema({
//     name:String,
//     roll:Number,
//     age: Number,
//     contact:{
//         type:String,
//         required:true,
//         minLength:6,
//         maxLength:15
//     },
//     Location:{
//         country:{
//             type:String,
//             required:true,
//             trim:true
//         }
//     }
// })

 



// const Student = mongoose.model('Student', studentSchema)

// module.exports = Student

