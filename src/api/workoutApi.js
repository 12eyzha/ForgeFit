import { supabase } from "./supabase";

export const getWorkouts = async () => {
  try {
    const { data, error } = await supabase
      .from("workouts")
      .select("*");

    if (error) {
      console.log("GET Error:", error);
      return [];
    }

    return data;
  } catch (error) {
    console.log("GET Error:", error);
    return [];
  }
};

export const createWorkout = async (workout) => {
  try {
    const { data, error } = await supabase
      .from("workouts")
      .insert([workout])
      .select();

    if (error) {
      console.log("POST Error:", error);
      return null;
    }

    return data[0];
  } catch (error) {
    console.log("POST Error:", error);
    return null;
  }
};