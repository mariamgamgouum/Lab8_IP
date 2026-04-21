const express = require('express');
const mongoose = require('mongoose');
const courseRouter = require('./routes/courseRouters');

const uri = 'mongodb+srv://mariamgamgoum_db_user:00K7cpOAGzTq0OpN@cluster0.stddn4y.mongodb.net/?appName=Cluster0'

const databaseConect = async () => {
    try{
        await mongoose.connect(uri);
        console.log('Connected to MongoDB')
    } 
    catch(error){
        console.log(error);
    }
};

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
databaseConect();

app.use('/api/courses', courseRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

