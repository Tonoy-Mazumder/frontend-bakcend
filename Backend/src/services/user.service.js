import User from "../models/user.model.js";

// Create User
export const createUser = async (userData) => {
  return await User.create(userData);
};

// Get All Users
export const getAllUsers = async () => {
  return await User.find();
};

// Get Single User
export const getUserById = async (id) => {
  return await User.findById(id);
};

// Update User
export const updateUser = async (id, userData) => {
  return await User.findByIdAndUpdate(id, userData, {
    new: true,
    runValidators: true,
  });
};

// Delete User
export const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};