import User from "../models/user.model.js";

export const createUserService = async (userData) => {
  const { name, email, role, status } = userData;

  const userExist = await User.findOne({ email });

  if (userExist) {
    throw new Error("User already found");
  }

  const savedData = await User.create({ name, email, role, status });
  return savedData;
}

export const getAllUserService = async () => {

  const allUsers = await User.find();

  if (!allUsers || allUsers.length === 0) {
    throw new Error("Users not found");
  }

  return allUsers;
}

export const getUserByIdService = async (userId) => {

  const userExist = await User.findById(userId);

  if (!userExist) {
    throw new Error("User not found");
  }

  return userExist;
}

export const updateUserService = async (userId, userData) => {
  const userExist = await User.findById(userId);

  if (!userExist) {
    throw new Error("User not found");
  }

  const userUpdate = await User.findByIdAndUpdate(userId, userData, { new: true })

  return userUpdate;
}

export const deleteUserService = async (userId) => {
  const userExist = await User.findById(userId);

  if (!userExist) {
    throw new Error("User not found");
  }

  const userDelete = await User.findByIdAndDelete(userId);

  return userDelete;
}

export const searchUserService = async (searchUsers) => {

  const searchResult = await User.find({ name: { $regex: searchUsers, $options: "i" } });

  if (!searchResult) {
    throw new Error("User not found");
  }

  return searchResult;
}