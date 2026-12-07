const { defaults } = require("autoprefixer");
const { default: mongoose } = require("mongoose");


const userSchema = mongoose.Schema({
  firstName:{
    type:String,
    required:[true,'First Name is required'],
  },
  lastName:String,
  email:{
    type:String,
    required:[true,'email is required'],
    unique:true
  },
  password:{
    type:String,
    required:[true,'Password is requried ']
  },
  userType:{
    type:String,
    enum:['guest','host'],
    default:'guest'
  },
  favourites:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:'Home',
  }]
})

module.exports = mongoose.model('User',userSchema);