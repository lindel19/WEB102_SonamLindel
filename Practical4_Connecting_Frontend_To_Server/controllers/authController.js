import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

let users = [
  {
    id: 1,
    username: "demo",
    email: "demo@example.com",
    password: bcrypt.hashSync("123456", 10),
    following: [2],
  },
  {
    id: 2,
    username: "sonam",
    email: "sonam@example.com",
    password: bcrypt.hashSync("123456", 10),
    following: [],
  },
  {
    id: 3,
    username: "karma",
    email: "karma@example.com",
    password: bcrypt.hashSync("123456", 10),
    following: [],
  },
];

export const signupUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Username, email, and password are required",
      });
    }

    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: users.length + 1,
      username,
      email,
      password: hashedPassword,
      following: [],
    };

    users.push(newUser);

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error during signup" });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = users.find((u) => u.email === email);

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, following: user.following },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        following: user.following,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error during login" });
  }
};

export { users };