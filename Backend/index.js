// import express from "express";
// import bodyParser from "body-parser";
// import cors from "cors";
// import Connection from "./db.js";

// // import Routes from "./routes/route.js";


// const app = express();

// app.use(cors());


// app.use(bodyParser.json({extended:true}));
// app.use(bodyParser.urlencoded({extended:true}));

// // app.use('/', Routes);

// const PORT = 5173;

// Connection();

// app.listen(PORT , () =>console.log(`Your server is running on port ${PORT}`));


// import express, { Router } from "express";
// import cookieParser from "cookie-parser";
// import cors from "cors";
// import mongoose from "mongoose";
// import dotenv from "dotenv";
// // import userRoutes from "./Routes/userRoutes.js";
// import userRoutes from "./Routes/userRoutes.js"

// import Connection from "./db.js";

// dotenv.config();
// const app = express();
// const port = process.env.PORT || 8080;

// const corsOptions = {
//   origin: true,
// };

// app.use(cors({
//   origin: 'http://localhost:5173', // Allow this specific origin
//   methods: ['GET', 'POST', 'PUT', 'DELETE'], // Specify allowed methods
//   credentials: true, // Allow cookies if needed
// }));


// app.use("/api/v1/user", userRoutes);
// // app.use("/api/v1/user", require("./routes/userRoutes"));
// Connection();
// app.listen(port, () => {
//   console.log("Server is running o port" + port);
// });


// const express = require("express");
// const colors = require("colors");
// const moragan = require("morgan");
// const dotenv = require("dotenv");
// const connectDB = require("./config/db");


import express, { Router } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import colors from "colors"
// import userRoutes from "./Routes/userRoutes.js";
import userRoutes from "./Routes/userRoutes.js"
import moragan from "morgan"
// import Connection from "./db.js";
import UserSchema from "./models/UserSchema.js";
// import UserModel from "./models/UserSchema.js";

//dotenv conig
dotenv.config();

//mongodb connection
// Connection();
mongoose.connect("mongodb://127.0.0.1:27017/wellness")

//rest obejct
const app = express();

app.use(
  cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  })
)
//middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(moragan("dev"));

//routes
app.post('/register', (req,res)=>{
    UserSchema.create(req.body)
    .then(users => res.json(users))
    .catch(err => res.json(err))
}
)
// app.use("/api/v1/user", userRoutes);

//port
const port = process.env.PORT || 8080;
//listen port
app.listen(port, () => {
  console.log(
    `Server Running in ${process.env.NODE_MODE} Mode on port ${process.env.PORT}`
      .bgCyan.white
  );
});
