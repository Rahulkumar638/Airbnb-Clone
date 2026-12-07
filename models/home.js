
const mongoose = require('mongoose');
//const favourite = require('./favourite');

const homeSchema = mongoose.Schema({
  housename:{type:String,required:true},
  price:{type:Number,required:true},
  location:{type:String,required:true},
  rating:{type:Number,required:true},
  photo:String,
  discription:String
});

// homeSchema.pre('findOneAndDelete',async function(next){
//   console.log("came to pre hook while delete");
//   const homeId = this.getQuery()._id;
//   await favourite.deleteMany({homeId:homeId});
  
// })

module.exports = mongoose.model('Home',homeSchema);


/**
 *  this.housename=housename;
    this.price=price;
    this.location=location;
    this.rating=rating;
    this.photo=photo;
    this.description = description;

    methods fetchAll(),save(),findById(homeId),deleteById(homeId)

 */

