// const mongoosh=require("mongoose");


// async function connectDB() {
//      try{
//         await   mongoosh.connect(process.env.MONGODB_URI);
         
//      }catch(e){
//         console.log(e)
//      }
// }

// module.exports= connectDB;


const mongoose = require("mongoose");

const cached = global._mongoose || (global._mongoose = { conn: null, promise: null });

async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) cached.promise = mongoose.connect(process.env.MONGODB_URI);
  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }
  return cached.conn;
}

module.exports = connectDB;