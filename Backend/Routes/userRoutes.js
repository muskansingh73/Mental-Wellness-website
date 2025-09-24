// const express = require("express");
import express, { Router } from "express"
import {loginController, registerController} from "../controllers/userCtrl.js"
// const {
//   loginController,
//   registerController,
// } = require("../controllers/userCtrl");

//router onject
const router = express.Router();

//routes
//LOGIN || POST
router.post("/login", loginController);

//REGISTER || POST
router.post("/register", registerController);

export default Router;