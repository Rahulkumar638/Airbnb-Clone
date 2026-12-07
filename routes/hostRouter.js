//core modules

//external modules
const express = require('express');
const hostRouter=express.Router();
//Local modules

const hostController= require('../controllers/hostController');


hostRouter.get("/add-home",hostController.getAddHome);
hostRouter.post("/add-home",hostController.postHomes);
hostRouter.get("/host-homelist",hostController.getHostHomes);
hostRouter.get("/edit-home/:homeid",hostController.getEditHome);

hostRouter.post("/edit-home",hostController.postEditHome);
hostRouter.post("/delete-home/:homeId",hostController.postDeleteHome);
module.exports = hostRouter;