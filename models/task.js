const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  }, 
  duedate: {
    type: Date,
  required: true,
  },
}, {
    timestamps: true,
}
);

module.exports = mongoose.model('Task', taskSchema);