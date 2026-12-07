const { Result } = require('postcss');
//const Favourite = require('../models/favourite');
const Home =require('../models/home');
const User = require('../models/user');;

exports.getindex = (req,res,next)=>{
  Home.find().then(resisterHomes =>{
    res.render('store/index',{
      resisterHomes:resisterHomes,
      pageTitle:'airbnb home',
      currentPage:'index',
      isLoggedIn:req.isLoggedIn,
      user: req.session.user,
    });
  })
    //console.log(resisterHomes)
    

}
exports.getHomes = (req,res,next)=>{
  Home.find().then(resisterHomes =>{
    //console.log(resisterHomes);
    res.render('store/home-list',{
      resisterHomes:resisterHomes,
      pageTitle:'airbnb home',
      currentPage:'home-list',
      isLoggedIn:req.isLoggedIn,
      user: req.session.user,
    });
  });
}
exports.getbookings = (req,res,next)=>{
 res.render('store/bookings',{
  pageTitle:'bookings',
  currentPage:'bookings',
  isLoggedIn:req.isLoggedIn,
  user: req.session.user,
});
}
exports.getfavouritesList = async (req,res,next)=>{
  const userId = req.session.user._id;
  const user = await User.findById(userId).populate('favourites')
     res.render('store/favourites',{
      favouriteHomes:user.favourites,
      pageTitle:'favourites homes',
      currentPage:'favourites',
      isLoggedIn:req.isLoggedIn,
      user: req.session.user,
    });

  
  
}

exports.getHomeDetails = (req,res,next)=>{
  
  const homeId = req.params.homeid;
  Home.findById(homeId).then(home =>{
    console.log("Home Details found ",home);
    if(!home){
      console.log("Home not found");
      res.redirect("/homes");
    }
    else{
      res.render('store/home-details',{
        home:home,
        pageTitle:'Home-Details',
        currentPage:'home-list',
        isLoggedIn:req.isLoggedIn,
        user: req.session.user,
      });
    }
    
  })
  
}
exports.postAddToFavourite = async (req,res,next) =>{
  const homeId= req.body.id;
  const userId = req.session.user._id;
  const user = await User.findById(userId);
  if(!user.favourites.includes(homeId)){
    user.favourites.push(homeId);
    await user.save();
  }
  res.redirect("/store/favourites");

  
}
exports.postRemoveFromFavourite = async (req,res,next)=>{
  const homeId = req.params.homeId;
  const userid = req.session.user._id;
  const user = await User.findById(userid);
  if(user.favourites.includes(homeId)){
    user.favourites=user.favourites.filter(fav => fav!=homeId);
    await user.save();
  }
 
    res.redirect('/store/favourites');
 
}