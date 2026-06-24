const FirstSchema = require('../schema/firstSchema')

exports.createEntry = async(req,res) =>{
    const {name, age, phone} = req.body

    try{
        if(!name || !age || !phone){
            res.status(400).json({
                message:"All fields required"
            })
        }

        const entry = await FirstSchema.create({
            name,
            age,
            phone
        })

        res.status(200).json({
            message:"entry created",
            data:entry
        })
    }catch(error){
        res.status(500).json({
            message:"Internal server error"
        })
    }

}