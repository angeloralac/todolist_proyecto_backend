var express = require('express');
var router = express.Router();
var TaskSchema = require('../models/task');
const DATABASE = process.env.DATABASE;

router.get('/getTasks', async function(req, res, next) {

    const db = req.db;

    try {

        if (DATABASE === 'MONGODB_URI') {

            let response = await TaskSchema.find({});
            res.status(200).json(response);

        }

    } catch(error) {

        res.status(500).json({ message: error.message });

    }

});

router.post('/addTask', async function(req, res) {

    const db = req.db;

    if(req.body && req.body.name && req.body.description && req.body.duedate) {

        try {

            if (DATABASE === 'MONGODB_URI') {

                let task = new TaskSchema(req.body);

                let response = await task.save();

                return res.status(200).json(response);

            } else {

                return res.status(500).json({
                    message: 'Database configuration error'
                });

            }

        } catch(error) {

            return res.status(500).json({
                message: error.message
            });

        }

    } else {

        return res.status(400).json({
            message: 'Missing fields'
        });

    }

});

router.delete('/removeTask/:id', async function(req, res) {

    const db = req.db;

    if (req.params && req.params.id) {

        try {

            if (DATABASE === 'MONGODB_URI') {

                await TaskSchema.findByIdAndDelete(req.params.id);

                res.status(200).json({
                    message: 'Task removed successfully'
                });

            }

        } catch(error) {

            res.status(500).json({ message: error.message });

        }

     } else {
            res.status(400).json({
                message: 'missing id'
            });

    }

});

module.exports = router;