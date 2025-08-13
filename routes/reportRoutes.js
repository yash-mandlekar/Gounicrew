const express = require("express");
const router = express.Router();
const reportController = require("../controllers/reportController.js");

router.post("/", reportController.createReport);
router.get("/", reportController.getAllReports);
router.get("/:id", reportController.getReportById);
router.get("/agent/:agentId", reportController.getReportsByAgent);
router.get("/performance", reportController.generatePerformanceReport);

module.exports = router;
