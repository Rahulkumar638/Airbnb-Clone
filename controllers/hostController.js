//const { resisterHomes } = require('../../Lecture12 airbnb practice/routes/host');
const Home =require('../models/home');
const fs = require('fs');

exports.getAddHome=(req,res,next)=>{
  res.render('host/edit-home',
    {pageTitle:'add home to airbnb',
    currentPage:'add-home',
    editing:false,
    isLoggedIn:req.isLoggedIn,
    user: req.session.user,
  })
};

exports.postHomes =((req,res,next)=>{
  //console.log('Home resistration successfull',req.body,req.body.Housename);
  const {housename,price,location,rating,description}=req.body;
  console.log(housename,price,location,rating,description);

  if(!req.file){
    return res.status(422).send("No image provided");
  }
  const photo = req.file.path;
  const home = new Home({
    housename,
    price,
    location,
    rating,
    photo,
    description
  });
  console.log(req.file);
  home.save().then(()=>{
    console.log("Home added successfully!")
    res.redirect("/host/host-homelist");
  }).catch(err =>{
    console.error("Error saving home:", err);
    next(err);
  })

 
})

exports.getHostHomes = (req,res,next)=>{
  Home.find().then(resisterHomes=>{
    
    res.render('host/host-homelist',{resisterHomes:resisterHomes,
      pageTitle:'host-homelist',
      currentPage:'host-homelist',
      isLoggedIn:req.isLoggedIn,
      user: req.session.user,
    });
  });
  
}

exports.getEditHome = (req,res,next) =>{
  const homeId = req.params.homeid;
  const editing = req.query.editing;
  Home.findById(homeId).then(home=>{
    if(!home){
      console.log("Home not found for editing!");
      res.redirect('/host/host-homelist');
    }
    else{
      console.log(homeId,editing,home);
      res.render('host/edit-home',
      { 
        pageTitle:'edit home to airbnb',
        currentPage:'host-homelist',
        home:home,
        editing:editing,
        isLoggedIn:req.isLoggedIn,
        user: req.session.user,
      })
    }
  }) 
 

}

exports.postEditHome = (req,res,next)=>{
  const {id,housename,price,location,rating,photo,discription}=req.body;
  
  Home.findById(id).then((home)=>{
    home.housename=housename,
    home.price=price,
    home.location=location,
    home.rating=rating,
    home.discription=discription;
    if(req.file){
      fs.unlink(home.photo,(err)=>{
        console.log("Error while deleting photo",err);
      })
      home.photo= req.file.path;
    }
    home.save().then((result)=>{
    console.log("Home updated Successfully!",result)
  }).catch(err=>{
    console.log("Error while updating home",err);
  })
  res.redirect("/host/host-homelist");
  }).catch(err =>{
    console.log("Error while finding home!!");
  })
  
}

exports.postDeleteHome = (req,res,next)=>{
  const homeId = req.params.homeId;
  console.log('came to delete',homeId);
  Home.findByIdAndDelete(homeId).then(() =>{
    res.redirect("/host/host-homelist");
  }).catch(error =>{
    console.log("Error occured while deleting",error);
    next(error);
  })  
}

