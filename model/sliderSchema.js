const mongoose = require('mongoose')

const sliderSchema = new mongoose.Schema({
    sliderTitle:String,
    sliderCaption: String,
    sliderImage:String,
    createAt:{
        type:Date,
        default:Date.now()
    }
})

module.exports = mongoose.model("slider", sliderSchema);