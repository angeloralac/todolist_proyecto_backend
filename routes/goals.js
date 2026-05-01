var express = require('express');
var router = express.Router();

let tasks = [
    { id: 1, name: 'Goal 1', description: 'Description of Goal 1', duedate: '2024-07-01' },
    { id: 2, name: 'Goal 2', description: 'Description of Goal 2', duedate: '2024-07-02' },
    { id: 3, name: 'Goal 3', description: 'Description of Goal 3', duedate: '2024-07-03' }
];

router.get('/getGoals', (req, res) => {
    res.json(tasks);
});

router.post('/addGoal', (req, res) => {
    const { name, description, duedate } = req.body;
    const newGoal = {
        id_: Math.floor(Math.random() * 1000) + 1,
        name,
        description,
        duedate
    };
    tasks.push(newGoal);
    res.json(newGoal);
});

router.delete('/removeGoal/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    tasks = tasks.filter(task => task.id !== taskId);
    res.json({ message: `Goal with id ${taskId} deleted` });
});


module.exports = router;