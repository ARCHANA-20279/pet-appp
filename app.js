const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());



// MongoDB Connection

mongoose.connect("mongodb://archana:archana@ac-58g5bmi-shard-00-00.5ys18b0.mongodb.net:27017,ac-58g5bmi-shard-00-01.5ys18b0.mongodb.net:27017,ac-58g5bmi-shard-00-02.5ys18b0.mongodb.net:27017/petdb?ssl=true&replicaSet=atlas-cngkhq-shard-0&authSource=admin&appName=Cluster0")

.then(()=>{

    console.log("MongoDB Connected");

})

.catch((err)=>{

    console.log(err);

});




// Pet Schema (13 Fields)

const petSchema = new mongoose.Schema({

    booking_id:String,

    pet_name:String,

    pet_type:String,

    breed:String,

    age:String,

    weight:String,

    vaccination_status:String,

    owner_name:String,

    owner_phone:String,

    owner_email:String,

    checkin_date:String,

    checkout_date:String,

    kennel_number:String

});



const Pet = mongoose.model("Pet",petSchema);




// API 1 : Add Pet

app.post("/add-pet",async(req,res)=>{


    const data = new Pet(req.body);


    await data.save();


    res.send({

        message:"Pet Added Successfully"

    });


});





// API 2 : View All Pets

app.post("/view-pet",async(req,res)=>{


    const data = await Pet.find();


    res.send(data);


});





app.listen(5000,()=>{

    console.log("Server running on port 5000");

});