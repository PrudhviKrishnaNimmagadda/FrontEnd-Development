const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const taskController = require("../controllers/task.controller");

router.post("/", auth, taskController.createTask);

module.exports = router;
