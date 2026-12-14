const test = require("node:test");
const assert = require("node:assert/strict");
process.env.GEMINI_API_KEY = "offline-test";
process.env.JWT_SECRET = "offline-test";
const Interview = require("../models/Interview");
const User = require("../models/User");
const ai = require("../gemini");
ai.evaluateInterview = async () => [{ score: 8, feedback: "Good" }];
const { submitInterview } = require("../controllers/interviewController");
const { login } = require("../controllers/authController");
const { matches } = require("../passwords");
const auth = require("../middleware/authenticateToken");
function response() {
  return {
    status(code) {
      this.code = code;
      return this;
    },
    json(value) {
      this.data = value;
    },
    send(value) {
      this.data = value;
    },
  };
}
const req = {
  user: { userId: "owner" },
  body: {
    interviewId: "a".repeat(24),
    questions: [{ userAnswer: " hello ", question: "changed" }],
  },
};
test("submission scopes lookup to authenticated user", async (t) => {
  let filter;
  t.mock.method(Interview, "findOne", async (query) => {
    filter = query;
    return null;
  });
  const res = response();
  await submitInterview(req, res);
  assert.deepEqual(filter, { _id: req.body.interviewId, userId: "owner" });
  assert.equal(res.code, 404);
});
test("reject malformed ID before database access", async () => {
  const res = response();
  await submitInterview({ ...req, body: { interviewId: "bad" } }, res);
  assert.equal(res.code, 400);
});
test("preserve generated questions, save answers and scores", async (t) => {
  const doc = { questions: [{ question: "original" }], save: t.mock.fn() };
  t.mock.method(Interview, "findOne", async () => doc);
  const res = response();
  await submitInterview(req, res);
  assert.equal(res.code, 200);
  assert.equal(doc.questions[0].question, "original");
  assert.equal(doc.questions[0].userAnswer, "hello");
  assert.equal(doc.questions[0].score, 8);
  assert.equal(doc.save.mock.callCount(), 1);
});
test("missing authentication stops requests", () => {
  const res = response();
  auth({ headers: {} }, res, () => assert.fail());
  assert.equal(res.code, 401);
});
test("existing account upgrades only after correct login", async (t) => {
  const user = { _id: "owner", password: "demo", save: t.mock.fn() };
  t.mock.method(User, "findOne", async () => user);
  const res = response();
  const attempt = (password) =>
    login({ body: { email: "test@example.org", password } }, res);
  await attempt("bad");
  assert.equal(res.code, 401);
  assert.equal(user.save.mock.callCount(), 0);
  await attempt("demo");
  assert.equal(user.password, undefined);
  assert.equal(await matches(user, "demo"), true);
  assert.equal(await matches(user, "bad"), false);
  const request = { headers: { authorization: "Bearer " + res.data.token } };
  auth(request, res, () => {});
  assert.equal(request.user.userId, "owner");
});
