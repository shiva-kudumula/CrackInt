const { hashPassword, matches } = require("../passwords");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

const register = async (request, response) => {
  try {
    const { name, email, password } = request.body;

    if (!name) {
      return response.status(400).send("Name is required");
    }

    if (typeof email !== "string" || !email) {
      return response.status(400).send("Email is required");
    }

    if (typeof password !== "string" || !password) {
      return response.status(400).send("Password is required");
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return response.status(400).send("Email already exists");
    }

    const user = new User({
      name,
      email,
      passwordHash: await hashPassword(password),
    });

    await user.save();

    response.status(201).send("User Registered Successfully!");
  } catch (error) {
    response.status(500).send("Internal Server Error");
  }
};

const login = async (request, response) => {
  try {
    const { email, password } = request.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !password
    ) {
      return response.status(400).send("Email and password required");
    }
    const user = await User.findOne({ email });
    if (!user || !(await matches(user, password))) {
      return response.status(401).send("Invalid email or password");
    }
    if (!user.passwordHash) {
      user.passwordHash = await hashPassword(password);
      user.password = undefined;
      await user.save();
    }

    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    response.status(200).json({
      message: "Login Successful!",
      token,
      name: user.name,
      email: user.email,
    });
  } catch (error) {
    response.status(500).send("Internal Server Error");
  }
};

module.exports = {
  register,
  login,
};
