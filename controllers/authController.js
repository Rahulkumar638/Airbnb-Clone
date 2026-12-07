const { check, validationResult } = require("express-validator");
const User = require("../models/user");
const bcrypt = require('bcryptjs');

exports.getLogin=(req,res,next)=>{
  res.render('auth/login',{
    pageTitle:'Login page',
    currentPage:'login',
    isLoggedIn:false,
    errors:[],
    oldInput:"",
    user:{},
  })
};

exports.postLogin = async(req,res,next)=>{
  //console.log(req.body);
  const {email,password} = req.body;
  const user = await User.findOne({email:email});
  if(!user){
    return res.status(422).render('auth/login',{
    pageTitle:'Login page',
    currentPage:'login',
    isLoggedIn:false,
    errors:["User does not exixts plz signup first"],
    oldInput:{email:""},
    user:{},
  });
  }

  const isMatch = await bcrypt.compare(password,user.password);
  if(!isMatch){
    return res.render('auth/login',{
      pageTitle:'Login page',
      currentPage:'Login',
      isLoggedIn:false,
      errors:["Invalid password"],
      oldInput:{email},
      user:{},
    })
  }
  // req.session.user=user;
  req.session.isLoggedIn = true;

  req.session.user = {
    _id: user._id.toString(),
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    userType: user.userType
  }; 
  req.session.save((err) => {
    if (err) {
        console.error("Session saving error:", err);
        return next(err);
    }

    res.redirect('/');
  });
} 

exports.postLogout =(req,res,next)=>{
  console.log(req.body);
  //res.cookie("isLoggedIn",false);
  //req.isLoggedIn= true;
  req.session.destroy(()=>{
    res.redirect("/login");
  })  
}

exports.getSignup=(req,res,next)=>{
  res.render('auth/signup',{
    pageTitle:'signup page',
    currentPage:'signup',
    isLoggedIn:false,
    errors:[],
    oldInput:{firstName:"",lastName:"",email:"",userType:""},
    user:{},
  })
};
exports.postSignup =[
  check("firstName")
  .trim()
  .isLength({min: 2})
  .withMessage("First Name should be atleast 2 characters long")
  .matches(/^[A-Za-z\s]+$/)
  .withMessage("First Name should contain only alphabets"),

  check("lastName")
  .matches(/^[A-Za-z\s]*$/)
  .withMessage("Last Name should contain only alphabets"),

  check("email")
  .isEmail()
  .withMessage("Please enter a valid email")
  .normalizeEmail(),

  check("password")
  .isLength({min: 8})
  .withMessage("Password should be atleast 8 characters long")
  .matches(/[A-Z]/)
  .withMessage("Password should contain atleast one uppercase letter")
  .matches(/[a-z]/)
  .withMessage("Password should contain atleast one lowercase letter")
  .matches(/[0-9]/)
  .withMessage("Password should contain atleast one number")
  .matches(/[!@&]/)
  .withMessage("Password should contain atleast one special character")
  .trim(),

  check("confirmPassword")
  .trim()
  .custom((value, {req}) => {
    if (value !== req.body.password) {
      throw new Error("Passwords do not match");
    }
    return true;
  }),

  check("userType")
  .notEmpty()
  .withMessage("Please select a user type")
  .isIn(['guest', 'host'])
  .withMessage("Invalid user type"),

  check("terms")
  .notEmpty()
  .withMessage("Please accept the terms and conditions")
  .custom((value, {req}) => {
    if (value !== "on") {
      throw new Error("Please accept the terms and conditions");
    }
    return true;
  }),


  (req,res,next)=>{
  //console.log(req.body);
  //req.session.isLoggedIn=true;
  //res.cookie("isLoggedIn",true);
  //req.isLoggedIn= true;
  const{firstName,lastName,email,password,userType}=req.body;
  const errors = validationResult(req);
  if(!errors.isEmpty()){
    return res.status(422).render("auth/signup",{
      pageTitle:"SignUp",
      currentPage:"signup",
      isLoggedIn:false,
      errors:errors.array().map(err=>err.msg),
      oldInput:{firstName,lastName,email,userType},
      user:{},
    })
  }

  bcrypt.hash(password,12).then(hashedPassword =>{
    const user = new User({firstName,lastName,email,password:hashedPassword,userType});
    return user.save();
  })
  .then(()=>{
    res.redirect("/login")
  }).catch(err=>{
    return res.status(422).render("auth/signup",{
      pageTitle:"SignUp",
      currentPage:"signup",
      isLoggedIn:false,
      errors:[err.message],
      oldInput:{firstName,lastName,email,userType},
      user:{},
    })
  })
  
}]



