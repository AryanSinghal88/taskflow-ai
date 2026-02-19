const express = require("express")
const {getGoalTasks, getTaskSuggestions} = require("../controllers/aiController");
const router = express.Router();

router.post("/suggest",getTaskSuggestions);
router.post("/goal", getGoalTasks);
module.exports = router