const router = require("express").Router();
const ctrl = require("../controllers/bookController");
router.get("/", ctrl.listBook);
router.get("/:id", ctrl.getBook);
router.post("/", ctrl.createBook);
module.exports = router;