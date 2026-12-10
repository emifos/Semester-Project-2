import { post } from "./apiClient.js";

export async function registerUser(userData) {
  try {
    return await post("/auth/register", userData);
  } catch (error) {
    throw new Error(`Registration failed: ${error.message}`);
  }
}

export async function loginUser(credentials) {
  try {
    return await post("/auth/login", credentials);
  } catch (error) {
    throw new Error(`Login failed: ${error.message}`);
  }
}
