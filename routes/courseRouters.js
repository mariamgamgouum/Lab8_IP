const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

router.get('/', async (req, res) => {
    try {
        const courses = await Course.find();
        res.status(200).json(courses);
    } 
    
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});


router.get('/:id', async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }
        res.status(200).json(course);
    } 
    
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/', async (req, res) => {
    const course = new Course({
        title: req.body.title,
        description: req.body.description,
        instructor_name: req.body.instructor_name,
        price: req.body.price,
        category: req.body.category,
        enrolled: req.body.enrolled || 1
    });

    try {
        const newCourse = await course.save();
        res.status(201).json(newCourse);
    } 
    
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }
        
        if (req.body.title) course.title = req.body.title;
        if (req.body.description) course.description = req.body.description;
        if (req.body.instructor_name) course.instructor_name = req.body.instructor_name;
        if (req.body.price) course.price = req.body.price;
        if (req.body.category) course.category = req.body.category;
        if (req.body.enrolled) course.enrolled = req.body.enrolled;
        
        const updatedCourse = await course.save();
        res.status(200).json(updatedCourse);
    } 
    
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }
        res.status(200).json({ message: 'Course deleted successfully' });
    } 
    
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;