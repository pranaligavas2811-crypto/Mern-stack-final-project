
const { default: mongoose } = require('mongoose');
const mongooose = require('mongoose');
const userSchema = new mongooose.Schema({
    fullname: String,
    email: String,
    password: String,
})

const USER = mongoose.model("USER", userSchema)

module.exports = USER