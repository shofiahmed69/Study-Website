const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
  
        name: {
            type: String,
            required: [true,"Course name is required" ]
        },
        description: {
            type: String,
            required: false,
            default: ""
        },
        videoUrl: {
            type: String,
            required: false,
            default: ""
        },
        category: {
            type: String,
            required: false,
            default: "General"
        },
        quantity:{
            type: Number,
            required: true,
            default: 0
        },
        price: {
            type: Number,
            required: true,
            default: 0
        },
        image: {
            type: String,
            required: false
        }, 
},
{ timestamps: true ,}

);
const Product = mongoose.model('Product', productSchema);
module.exports = Product;