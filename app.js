const path = require('path');

//External module
const session = require('express-session');
const express =require('express');
const MongoDBStore = require('connect-mongodb-session')(session);
const { default: mongoose } = require('mongoose');
const DB_URl="mongodb+srv://rahul559300_db_user:rahul@rahulkumar.k5lkzxd.mongodb.net/airbnb";
const multer = require('multer');

//Local modules
const rootDir=require('./utils/pathUtils')
const storeRouter =require('./routes/storeRouter');
const hostRouter =require('./routes/hostRouter');
const authRouter = require('./routes/authRouter');
const errorcontroller = require('./controllers/error');
const cluster = require('cluster');

const app = express();
app.set('view engine','ejs');
app.set('views','views')
const store = new MongoDBStore({
  uri:DB_URl,
  collection:'session',
})

app.use(express.static(path.join(rootDir,'public')));
app.use(express.urlencoded());
const randomString = (length)=>{
  const character='abcdefghijklmnopqrstuvwxyz';
  let result;
  for(let i=0;i<length;i++){
    result+=character.charAt(Math.floor(Math.random()*character.length));
  }
  return result;
}

const storage = multer.diskStorage({
  destination:(req,file,cb)=>{
    cb(null,("uploads/"));
  },
  filename:(req,file,cb)=>{
    cb(null,randomString(5)+'_'+file.originalname);
  }
})
const fileFilter =(req,file,cb) => {
  if(file.mimetype === 'image/png' || file.mimetype === 'image/jpg' ||file.mimetype === 'image/jpeg'){
    cb(null,true);
  }
  else{
    cb(null,false);
  }
}

const multerOptions = {
  storage,fileFilter
}

app.use(multer(multerOptions).single('photo'))
app.use('/uploads',express.static(path.join(rootDir,"uploads")));
app.use('/host/uploads',express.static(path.join(rootDir,"uploads")));
app.use('/homes/uploads',express.static(path.join(rootDir,"uploads")));
app.use((req,res,next)=>{
  //console.log(req.url,req.method);
  next();
})
app.use(session({
  secret:'Rahul kumar',
  resave:false,
  saveUninitialized:true,
  store:store,
}))
app.use((req,res,next)=>{
  //console.log("cookie check middleware",req.get('cookie'));
  req.isLoggedIn = req.session.isLoggedIn;
  next();
})
app.use(authRouter);
app.use(storeRouter);
app.use("/host",(req,res,next)=>{
  if(!req.isLoggedIn){
    return res.redirect('/login');
  }
  next();
})
app.use("/host",hostRouter);
app.use(errorcontroller.getError);
const PORT = 3000;
mongoose.connect(DB_URl).then(() =>{
  //console.log(client);
  app.listen(PORT,()=>{
   console.log("Connected to mongo");
   console.log(`Server is listening on adddress: http://localhost:${PORT}`);
  })
}).catch(err =>{
    console.log("Error while connecting to mongo!!")
});

