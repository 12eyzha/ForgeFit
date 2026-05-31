import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { colors } from "../../assets/theme";
import { createWorkout } from "../api/workoutApi";

export default function AddWorkout({ navigation }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = async () => {
    const workoutData = {
      title,
      category,
      image,
      createdAt: "30 min",
      totalComments: 0,
    };

    const result = await createWorkout(workoutData);

    if (result) {
      Alert.alert("Success", "Workout berhasil ditambahkan");

      setTitle("");
      setCategory("");
      setImage("");

      navigation.goBack();
    } else {
      Alert.alert("Error", "Gagal menambahkan workout");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Workout</Text>

      <TextInput
        style={styles.input}
        placeholder="Workout Title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Category"
        value={category}
        onChangeText={setCategory}
      />

      <TextInput
        style={styles.input}
        placeholder="Image URL"
        value={image}
        onChangeText={setImage}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit}
      >
        <Text style={styles.buttonText}>
          Save Workout
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.white(),
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },

  button: {
    backgroundColor: colors.blue(),
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});