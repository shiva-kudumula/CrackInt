const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authenticateToken");

const {
    createInterview,
    submitInterview,
    getInterviews,
    getInterviewById,
    deleteInterview,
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

router.delete(
    "/interview/:id",
    authenticateToken,
    deleteInterview
);

module.exports = router;
