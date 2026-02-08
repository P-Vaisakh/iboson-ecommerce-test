const { default: mongoose } = require("mongoose")

const connectDB =()=>{
    mongoose.connect(process.env.MONGODB_URI).then(()=>{
        console.log("Server connected to DB");
    }).catch(err=>{
        console.log(err);
    })
}

module.exports = connectDB