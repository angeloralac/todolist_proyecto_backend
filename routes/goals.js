var express = require('express');
var router = express.Router();
var GoalSchema = require('../models/goal');
const DATABASE = process.env.DATABASE;

router.get('/getGoals', async function(req, res, next) {

    const db = req.db;

    try {

        if (DATABASE === 'MONGODB_URI') {

            let response = await GoalSchema.find({});
            res.status(200).json(response);

        }

    } catch(error) {

        res.status(500).json({ message: error.message });

    }

});

router.post('/addGoal', async function(req, res) {

    const db = req.db;

    if(req.body && req.body.name && req.body.description && req.body.duedate) {

        try {

            if (DATABASE === 'MONGODB_URI') {

                let goal = new GoalSchema(req.body);

                let response = await goal.save();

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

router.delete('/removeGoal/:id', async function(req, res) {

    const db = req.db;

    if (req.params && req.params.id) {

        try {

            if (DATABASE === 'MONGODB_URI') {

                await GoalSchema.findByIdAndDelete(req.params.id);

                res.status(200).json({
                    message: 'Goal removed successfully'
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