const Task = require("../models/task");

exports.getAllTasks = async(req,res)=>{
    try{
        const tasks = await Task.find().sort({createdAt:-1});
        res.status(200).json({
            count : tasks.length,
            data : tasks
        })
    }
    catch(error){
        res.status(500).json({
            message : "Server Error",
            error : error.message
        })
    }
}
exports.getTaskById = async(req,res)=>{
    try{
        const task = await Task.findById(req.params.id);
        if(!task){
            return res.status(404).json({
                message : "Task not found",
            })
        }
        res.status(200).json({
            data : task
        })

    }
    catch(error){
        res.status(500).json({
            message : "Server Error",
            error : error.message
        })
    }
}

exports.createTask = async(req,res)=>{
    try{
        const task = await Task.create(req.body);
        res.status(201).json({
            data : task
        })
    }
    catch(error){
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: 'Validation error',
                errors: messages
            });
        }
                
        res.status(500).json({
          success: false,
          message: 'Server error',
          error: error.message
        });
    }
            
}

exports.updateTask = async(req,res)=>{
    try{
        const task = await Task.findByIdAndUpdate(req.params.id,req.body)
        if (!task) {
          return res.status(404).json({
            success: false,
            message: 'Task not found'
          });
        }
        
        res.status(200).json({
          success: true,
          data: task
        });
      } catch (error) {
        if (error.name === 'ValidationError') {
          const messages = Object.values(error.errors).map(err => err.message);
              return res.status(400).json({
                success: false,
                message: 'Validation error',
                errors: messages
              });
            }
            
            res.status(500).json({
              success: false,
              message: 'Server error',
              error: error.message
            });
          }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.getTasksByStatus = async(req,res)=>{
    try{
        const status = req.params.status;
        const validStatuses = ['todo','in-progress','completed'];
        if(!validStatuses.includes(status)){
            return res.status(400).json({
                message : "Invalid status"
            })
        }
        const tasks = await Task.find({status}).sort({createdAt:-1});
        res.status(200).json({
            count : tasks.length,
            data : tasks
        })
    }
    catch (error) {
        res.status(500).json({
          success: false,
          message: 'Server error',
          error: error.message
    });
    }
}

exports.getTaskStats = async(req,res)=>{
    try{
        const totalTasks = await Task.countDocuments();
    const completedTasks = await Task.countDocuments({status : 'completed'})
    const inProgressTasks = await Task.countDocuments({status : 'in-progress'})
    const todoTasks = await Task.countDocuments({status : 'todo'})

    const overdueTasks = await Task.find({
        dueDate: {$lt : new Date()},
        status : {$ne : 'completed'}
    }).countDocuments;

    res.status(200).json({
        data: {
            total : totalTasks,
            completed : completedTasks,
            inProgress : inProgressTasks,
            todo : todoTasks,
            overdue : overdueTasks,
            completionRate : totalTasks>0? ((completedTasks/totalTasks)*100).toFixed(1) : 0
        }
    })
    }
    catch (error) {
        res.status(500).json({
          success: false,
          message: 'Server error',
          error: error.message
    });
    }
}
