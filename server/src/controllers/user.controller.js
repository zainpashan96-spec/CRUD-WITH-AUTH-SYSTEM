import { createUserService, getAllUserService, getUserByIdService, updateUserService, deleteUserService, searchUserService } from "../services/user.service.js";

export const createUser = async (req, res) => {
  try {
    const user = req.body;

    const savedUser = await createUserService(user);

    res.status(200).json({ message: "User created Successfully", user: savedUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export const getAllUsers = async (req, res) => {
  try {
    const getAllUser = await getAllUserService();

    res.status(200).json(getAllUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export const getUserById = async (req, res) => {
  try {
    const id = req.params.id;

    const userById = await getUserByIdService(id);

    res.status(200).json(userById);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export const updateUser = async (req, res) => {
  try {
    const id = req.params.id;

    const userUpdate = await updateUserService(id, req.body);

    res.status(200).json(userUpdate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;

    const userDelete = await deleteUserService(id);

    res.status(200).json({ message: "User deleted successfully", user: userDelete });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export const searchUser = async (req, res) => {
  try {
    const searchUsers = req.query.name;

    const searchResult = await searchUserService(searchUsers);

    res.status(200).json(searchResult);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}