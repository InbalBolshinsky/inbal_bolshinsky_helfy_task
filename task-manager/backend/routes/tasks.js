const express = require('express');
const validateTask = require('../middleware/validateTask');
const router = express.Router();


// storing tasks in memory (array), no DB
let tasks = [];
let nextID = 1;

// GET /api/tasks: get all tasks
router.get('/', (req, res) => {
    res.status(200).json(tasks);
});

// POST /api/tasks: create a new task
router.post('/', validateTask, (req, res) => {
    const newTask = {
        id: nextID,
        title: req.body.title.trim(),
        description: req.body.description || '',
        completed: false, //default is that task isn't completed
        createdAt: new Date(),
        priority: req.body.priority || 'medium'
    };

    nextID++;
    tasks.push(newTask);

    res.status(201).json(newTask);
});

// PUT /api/tasks/:id: update a task
router.put('/:id', validateTask, (req,res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(task => task.id === id);

    if(!task){
        return res.status(404).json({error: 'Task not found'});
    }

    task.title = req.body.title.trim();
    task.description = req.body.description || '';
    task.priority = req.body.priority || 'medium';

    res.status(200).json(task);
});

// DELETE /api/tasks/:id: delete a task
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = tasks.findIndex(task => task.id === id);

    if(index === -1){
        return res.status(404).json({error: 'Task not found'});
    }

    const deletedTask = tasks[index];
    tasks.splice(index, 1);

    res.status(200).json(deletedTask);
});

// PATCH /api/tasks/:id/toggle: toggle task completion
router.patch('/:id/toggle', (req, res) => {
    const id  =parseInt(req.params.id);
    const task = tasks.find(task => task.id === id);

    if(!task){
        return res.status(404).json({error: 'Task not found'});
    }

    task.completed = !task.completed;
    res.status(200).json(task);
})

module.exports = router;