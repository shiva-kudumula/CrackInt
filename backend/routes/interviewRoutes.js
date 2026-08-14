const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authenticateToken");

const {
    createInterview,
    submitInterview,
    getInterviews,
    getInterviewById,
} = require("../controllers/interviewController");

router.post(
    "/interview",
    authenticateToken,
    createInterview
);

router.post(
    "/submit-interview",
    authenticateToken,
    submitInterview
);

router.get(
    "/interviews",
    authenticateToken,
    getInterviews
);

router.get(
    "/interview/:id",
    authenticateToken,
    getInterviewById
);

module.exports = router;