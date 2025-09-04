const express = require("express");
const morgan = require("morgan");
const dotenv = require("dotenv");
const cors = require("cors")
const {connectDb} = require("./config/db");
//rest object
const app = express();
//dotenv call
dotenv.config();
//db connection
connectDb();
//middleware
app.use(express.json());
app.use(morgan('dev'));
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET","POST"],
  credentials: true
}));
//route
app.use("/api/v1/auth",require("./routes/authRoutes"));
app.get('/',(req, res)=>{
  return res.status(200).send("<h1>authorization token</h1>")
});

//port
const PORT = process.env.PORT || 5000;

//listen
app.listen(PORT,()=>{
  console.log(`server running on ${PORT}`);
});