import React, { createContext, useState, useContext, useEffect } from "react";
import { UNSAFE_useFogOFWarDiscovery } from "react-router";
import { handleGetAppUsersApi, deleteUserApi, updateUserProfileApi } from "../Apis/userApis";

const UserContext = createContext();

export const useUserContext = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUserContext must be used within a UserProvider");
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);


  // Get all users
  const getUsers = () => {
    return users;
  };

  const getUserById = (id) => {
    return users.find((user) => user._id == id);
  };

  const updateUser = (id, updatedUser) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user._id === id ? { ...user, ...updatedUser } : user
      )
    );
  };

  const handleGetAllUsers = async () => {
    try {
      let response = await handleGetAppUsersApi();
      setUsers(response?.data?.users);
    } catch (err) {
      console.log(err);
      throw err;
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      const response = await deleteUserApi(id);
      setUsers((prev) =>
        prev.filter((user) => user?._id !== response?.data?.user?._id)
      );
    } catch (error) {
      throw error;
    }
  };

  const UpdateUserProfile = async (userId, userData) => {
    try {
      // Call the API to update the user on the server
      const response = await updateUserProfileApi(userId, userData);
      
      // Update the user in local state
      setUsers(prevUsers => 
        prevUsers.map(user => 
          user._id === userId ? { ...user, ...response.data.data.user } : user
        )
      );
      
      // Return the updated user data
      return response.data.data.user;
    } catch (error) {
      console.error("Failed to update user profile:", error);
      throw error; // Re-throw the error for components to handle
    }
  };

  return (
    <UserContext.Provider
      value={{
        users,
        getUsers,
        getUserById,
        updateUser,
        handleGetAllUsers,
        handleDeleteUser,
        UpdateUserProfile, 
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
