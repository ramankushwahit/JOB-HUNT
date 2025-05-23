import express from "express";
import cookieParser from "cookie-parser"
import cors from "cors";
import dotenv from "dotenv"
import connectDB from "./utils/database.js";
import userRoute from "./routes/user.js";
import companyRoute from "./routes/company.js";
import jobRoute from "./routes/job.js";
import applicationRouter from "./routes/application.js";
dotenv.config({});



const app = express();

app.get("/home" , (req , res)=>{
     return res.status(200).json({
       message : "I am coming from backend",
       success : true
     })
})


// middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
// const corsOption = {
//      origin : 'https://localhost:5173',
//      Credential : true
// }
// app.use(cors(corsOption));
const allowedOrigins = ['http://localhost:5173', 'https://localhost:5173'];

const corsOption = {
    origin: (origin, callback) => {
        if (allowedOrigins.includes(origin) || !origin) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
};

app.use(cors(corsOption));




const PORT = process.env.PORT || 4000;

//api's
app.use("/api/v1/user" , userRoute);
app.use("/api/v1/company" , companyRoute);
app.use("/api/v1/job" , jobRoute);
app.use("/api/v1/application" , applicationRouter)

app.listen(PORT ,()=>{
   connectDB();
   console.log(`App is running at Port ${PORT}`);
   
})

