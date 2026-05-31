import axios from "axios";

const BASE_URL =
  "https://6a1c0f638858a003817b7f59.mockapi.io";

export const getWorkouts = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/Workouts`);
    return response.data;
  } catch (error) {
    console.log("GET Error:", error);
    return [];
  }
};

export const createWorkout = async (workout) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/Workouts`,
      workout
    );

    return response.data;
  } catch (error) {
    console.log("POST Error:", error);
    return null;
  }
};