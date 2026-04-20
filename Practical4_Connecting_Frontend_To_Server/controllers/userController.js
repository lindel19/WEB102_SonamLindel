import { users } from "./authController.js";

export const getUsers = (req, res) => {
  const safeUsers = users.map(({ password, ...rest }) => rest);
  res.status(200).json(safeUsers);
};

export const getUserProfile = (req, res) => {
  const { id } = req.params;
  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const { password, ...safeUser } = user;
  res.status(200).json(safeUser);
};

export const followUser = (req, res) => {
  const currentUser = users.find((u) => u.id === req.user.id);
  const targetUser = users.find((u) => u.id === Number(req.params.id));

  if (!currentUser) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (!targetUser) {
    return res.status(404).json({ message: "User not found" });
  }

  if (currentUser.id === targetUser.id) {
    return res.status(400).json({ message: "You cannot follow yourself" });
  }

  if (!currentUser.following.includes(targetUser.id)) {
    currentUser.following.push(targetUser.id);
  }

  const { password, ...safeCurrentUser } = currentUser;

  res.status(200).json({
    message: "User followed successfully",
    user: safeCurrentUser,
  });
};