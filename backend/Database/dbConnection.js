

const mongoose = require('mongoose')

const mongoURL = "mongodb://localhost:27017/BCAQuickBite"

function ConnectDB(){
mongoose.connect(mongoURL)
.then(function(){
    console.log("Database Connected Successfully")
})
.catch(function(error){
    console.log("Error in Database Connection", error)              
})

}
module.exports = ConnectDB