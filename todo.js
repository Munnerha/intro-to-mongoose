const dotenv = require('dotenv');
const mongoose = require('mongoose');
dotenv.config();
const connect = async () => {
    // Connect to MongoDB using the MONGODB_URI specified in our .env file.
    try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');    
    } catch(error) {
        console.log("The error is", error.message);
    }
}

connect();
const todoSchema=new mongoose.Schema({
    text:String,
    isComplete:Boolean,
});
const Todo=mongoose.model('Todo', todoSchema);
module.exports=Todo;
