
//external module
const express =require('express');
const storeRouter = express.Router();
//localmodule
//const rootDir=require('../utils/pathUtils')
const storeController=require('../controllers/storeController');


storeRouter.get("/",storeController.getindex);
storeRouter.get("/store/homes",storeController.getHomes);
storeRouter.get("/store/bookings",storeController.getbookings);
storeRouter.get("/store/favourites",storeController.getfavouritesList);
storeRouter.post("/store/favourites",storeController.postAddToFavourite);

storeRouter.get("/homes/:homeid",storeController.getHomeDetails)
storeRouter.post("/store/favourites/delete/:homeId",storeController.postRemoveFromFavourite);
module.exports=storeRouter;;
