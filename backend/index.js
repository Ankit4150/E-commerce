 

// // const express=require("express")
// // const cors =require("cors");
// //  const connectDB=require('./config/db')
// // const router =require("./routes")
// // const cookieParser = require('cookie-parser');
// // require("dotenv").config();


// // const dns = require('dns');
// // dns.setServers(['1.1.1.1', '8.8.8.8']);

// // const app=express();
// //  const dns = require('dns');
// // dns.setServers(['1.1.1.1', '8.8.8.8']);

// // app.use(cors({
// //     origin:process.env.FRONTEND_URL,
// //     credentials:true
// // }));

// // app.use(express.json());
// // app.use(cookieParser());
// // app.use("/api",router)



// // const PORT=8080 || process.env.PORT;

// // connectDB().then(()=>{
// //  app.listen(PORT,()=>{
// //     console.log("database connected ")
// //     console.log("server is running")
// // })
// // })






// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./config/db");
// const router = require("./routes");
// const cookieParser = require("cookie-parser");
// require("dotenv").config();

// // DNS configuration
// const dns = require("dns");
// dns.setServers(["1.1.1.1", "8.8.8.8"]);

// const app = express();

// app.use(cors({
//     origin: process.env.FRONTEND_URL,
//     credentials: true
// }));

// app.use(express.json());
// app.use(cookieParser());

// app.use("/api", router);

// const PORT = process.env.PORT || 8080;

// connectDB().then(() => {
//     app.listen(PORT, () => {
//         console.log("Database connected");
//         console.log(`Server is running on port ${PORT}`);
//     });
// }).catch((error) => {
//     console.error("Database connection failed:", error);
// });





require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const router = require("./routes");
const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());

// har request pe DB connected hai ye ensure karo (Vercel ke liye zaroori)
app.use(async (req, res, next) => {
  await connectDB();
  next();
});

app.use("/api", router);

// sirf local pe server chalao, Vercel pe nahi
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 8080;
  app.listen(PORT, () => console.log("server is running on", PORT));
}

module.exports = app;