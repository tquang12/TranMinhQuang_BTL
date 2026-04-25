const mongoose = require('mongoose')

const connectDB = async () =>{
    try{
        await mongoose.connect('mongodb://127.0.0.1:27017/ThuVien',{
            useNewUrlParser : true,
            useUnifiedTopology :true,
        });
        console.log("connected to database");
    }catch(error){
        console.error('connection failed', error.message);
    }
};

module.exports = connectDB;