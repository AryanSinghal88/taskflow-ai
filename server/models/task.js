const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    title : {
        type : String,
        required : [true,'Task title is required'],
        trim : true,
        minLength : [1,'Title must be atleast 1 character'],
        maxLength : [200,'Title cannot exceed 200 characters']
    },
    description : {
        type : String,
        trim : true,
        maxLength : [1000,'Description cannot exceed 1000 characters']
    },
    status : {
        type : String,
        enum : {
            values : ['todo','in-progress','completed'],
            message : '{VALUE} is not a valid status'
        },
        default : 'todo'

    },
    priority : {
        type : String,
        enum : ['low','medium','high','urgent'],
        default : 'medium'
    },
    category : {
        type : String,
        enum : ['work','personal','shopping','health','other'],
        default : 'other'
    },
    dueDate : {
        type : Date
    },
    completedAt : {
        type : Date
    },
    estimatedMinutes : {
        type : Number,
        min : [1,'Estimated time must be atleast 1 minute'],
        max : [1440,'Estimated time cannot exceed 24 hours']
    },
    tags : {
        type : [String],
        default : []
    }

    },
    {
        timestamps : true
    }

)


taskSchema.virtual('isOverdue').get(function() {
  if (!this.dueDate || this.status === 'completed') {
    return false;
  }
  return new Date() > this.dueDate;
});

taskSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    delete ret.__v;
    return ret;
  }
});

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
