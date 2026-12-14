const Interview = require("../models/Interview");
const { generateQuestions, evaluateInterview } = require("../gemini");

const createInterview = async (request, response) => {
  try {
    const { role, difficulty, numberOfQuestions } = request.body;

    const userId = request.user.userId;

    const questions = await generateQuestions(
      role,
      difficulty,
      numberOfQuestions,
    );

    const interview = new Interview({
      userId,
      role,
      difficulty,
      numberOfQuestions,
      questions,
    });

    await interview.save();

    response.status(201).json({
      message: "Interview Created Successfully!",
      interview,
      questions: interview.questions,
    });
  } catch (error) {
    console.log(error);
    response.status(500).send("Internal Server Error");
  }
};

const getInterviewById = async (request, response) => {
  try {
    const userId = request.user.userId;
    const interviewId = request.params.id;

    const interview = await Interview.findOne({
      _id: interviewId,
      userId: userId,
    });

    if (!interview) {
      return response.status(404).json({
        message: "Interview Not Found",
      });
    }

    response.status(200).json({
      message: "Interview retrieved successfully!",
      interview,
    });
  } catch (error) {
    console.log(error);
    response.status(500).send("Internal Server Error");
  }
};

const submitInterview = async (request, response) => {
  try {
    const { interviewId, questions } = request.body;

    if (
      typeof interviewId !== "string" ||
      !/^[a-f0-9]{24}$/i.test(interviewId)
    ) {
      return response.status(400).json({ message: "Invalid interview ID" });
    }
    const interview = await Interview.findOne({
      _id: interviewId,
      userId: request.user.userId,
    });

    if (!interview) {
      return response.status(404).json({
        message: "Interview Not Found",
      });
    }

    if (
      !Array.isArray(questions) ||
      questions.length !== interview.questions.length ||
      questions.some(
        (q) => typeof q?.userAnswer !== "string" || q.userAnswer.length > 10000,
      )
    ) {
      return response
        .status(400)
        .json({
          message:
            "Provide one answer per question, up to 10,000 characters each.",
        });
    }
    interview.questions.forEach((q, i) => {
      q.userAnswer = questions[i].userAnswer.trim();
    });

    const evaluations = await evaluateInterview(interview.questions);

    interview.questions.forEach((question, index) => {
      const evaluation = evaluations[index];
      if (evaluation) {
        question.score = evaluation.score;
        question.feedback = evaluation.feedback;
      } else {
        question.score = 0;
        question.feedback = "Evaluation unavailable.";
      }
    });
    await interview.save();

    response.status(200).json({
      message: "Interview Submitted Successfully!",
      interview,
    });
  } catch (error) {
    console.log(error);
    response.status(500).send("Internal Server Error");
  }
};

const getInterviews = async (request, response) => {
  try {
    const userId = request.user.userId;
    const interviews = await Interview.find({ userId }).sort({ _id: -1 });
    response.status(200).json({
      message: "Interviews retrieved successfully!",
      interviews,
    });
  } catch (error) {
    console.log(error);
    response.status(500).send("Internal Server Error");
  }
};

const deleteInterview = async (request, response) => {
  try {
    const deletedInterview = await Interview.findOneAndDelete({
      _id: request.params.id,
      userId: request.user.userId,
    });

    if (!deletedInterview) {
      return response.status(404).json({ message: "Interview Not Found" });
    }

    return response
      .status(200)
      .json({ message: "Interview deleted successfully" });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Unable to delete interview" });
  }
};

module.exports = {
  createInterview,
  submitInterview,
  getInterviews,
  getInterviewById,
  deleteInterview,
};
