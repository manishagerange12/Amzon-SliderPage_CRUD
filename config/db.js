const mongoose = require('mongoose')

const connection = async () => {
   try{

     await mongoose.connect('mongodb+srv://gerangemanisha123_db_user:2004@cluster0.f3ybxbg.mongodb.net/UserDATA')

     console.log("DB Connected Successfully")
     console.log(mongoose.connection.readyState)

   }catch(err){

     console.log("DB Connection Failed")
     console.log(err)

   }
}

connection()

module.exports = connection