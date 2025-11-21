const mongoose = require('mongoose');
const { array } = require('./multer');

mongoose.connect("mongodb://127.0.0.1:27017/printerestclone")

const postschema = new mongoose.Schema({
    PostText:{
        type: String,
        required: true,
    },
    image:{
        type:String,
    },
    users:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users'
    },
    createdat:{
        type:Date,
        default: Date.now, 
    }
})

module.exports = mongoose.model('posts',postschema);