const mongoose =  require("mongoose");

const coursesSchema = new mongoose.Schema({
    title: String,

    description: String, 

    instructor_name: String,
    
    price: Number,

    category: String,

    enrolled:{
        type: Number,
        default: 1
    }
});

module.exports = mongoose.model("Courses", coursesSchema);