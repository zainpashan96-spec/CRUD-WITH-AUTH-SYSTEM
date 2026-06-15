import express from "express";
import { createUser, getAllUsers, getUserById, updateUser, deleteUser, searchUser } from "../controllers/user.controller.js";
import { tokenAuthentication } from "../middlewares/auth.middleware.js";

const userRouter = express.Router();

userRouter.post("/user", tokenAuthentication, createUser);
userRouter.get("/users", tokenAuthentication, getAllUsers);
userRouter.get("/user/:id", tokenAuthentication, getUserById);
userRouter.put("/update/user/:id", tokenAuthentication, updateUser);
userRouter.delete("/delete/user/:id", tokenAuthentication, deleteUser);
userRouter.get("/search/user/", tokenAuthentication, searchUser);

export default userRouter;