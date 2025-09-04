const mongoose = require("mongoose");

//function mongoodb connect

const connectDb = async(req, res) =>{
  try{
    await mongoose.connect(process.env.MONGO_URL)
    console.log(`connect to the db,${mongoose.connection.host}`)
  }catch(error){
    console.log('DB error',error)
  }
}

module.exports = {connectDb}