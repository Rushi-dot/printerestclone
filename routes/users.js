const mongoose = require('mongoose')
const plm = require('passport-local-mongoose')
const { array } = require('./multer')

mongoose.connect("mongodb://127.0.0.1:27017/printerestclone")

const userschema = new mongoose.Schema({
  username: String,
  email:{
    type: String,
    required: true,
    unique: true,
  },
  password: String,
  posts:[{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'posts'
  }], 
  bio: String,
  profileimage: String,
})

userschema.plugin(plm)

module.exports = mongoose.model('users',userschema);