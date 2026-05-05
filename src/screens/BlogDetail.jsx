import React, { useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Image,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function BlogDetail() {
  const navigation = useNavigation();
  const route = useRoute();

  const { blogId } = route.params || {};

  const scrollY = useRef(new Animated.Value(0)).current;

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 120],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail</Text>
        <View style={{ width: 24 }} />
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
      >
        {/* IMAGE */}
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1599058917212-d750089bc07e",
          }}
          style={styles.image}
        />

        {/* CONTENT CARD */}
        <View style={styles.card}>
          <Text style={styles.category}>WORKOUT</Text>
          <Text style={styles.title}>Full Body Training</Text>
          <Text style={styles.meta}>ID: {blogId}</Text>

          <Text style={styles.paragraph}>
            Full body training adalah metode latihan yang melibatkan seluruh
            kelompok otot utama dalam satu sesi. Cocok untuk meningkatkan
            kekuatan dan membakar kalori secara efektif.
          </Text>

          {/* 🔥 MANFAAT */}
          <Text style={styles.sectionTitle}>Manfaat</Text>

          <View style={styles.grid}>
            {[
              "Meningkatkan kekuatan otot",
              "Membakar kalori lebih banyak",
              "Meningkatkan stamina",
              "Melatih keseimbangan tubuh",
            ].map((item, i) => (
              <View key={i} style={styles.benefitCard}>
                <Text style={styles.benefitText}>{item}</Text>
              </View>
            ))}
          </View>

          {/* 🔥 LANGKAH */}
          <Text style={styles.sectionTitle}>Langkah Latihan</Text>

          {Array.from({ length: 6 }).map((_, i) => (
            <View key={i} style={styles.stepCard}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{i + 1}</Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.stepTitle}>Step {i + 1}</Text>
                <Text style={styles.stepDesc}>
                  Lakukan gerakan dengan teknik yang benar dan jaga konsistensi.
                </Text>
              </View>
            </View>
          ))}
        </View>
      </Animated.ScrollView>

      {/* BUTTON */}
      <View style={styles.bottomWrapper}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Start Workout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
  },

  header: {
    position: "absolute",
    top: 40,
    left: 16,
    right: 16,
    zIndex: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  back: {
    fontSize: 22,
    fontWeight: "bold",
  },

  headerTitle: {
    fontWeight: "600",
  },

  image: {
    width: "100%",
    height: 260,
  },

  card: {
    backgroundColor: "white",
    marginTop: -30,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
  },

  category: {
    fontSize: 12,
    color: "#4A90E2",
    fontWeight: "600",
    marginBottom: 6,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 4,
  },

  meta: {
    fontSize: 12,
    color: "gray",
    marginBottom: 16,
  },

  paragraph: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 16,
    color: "#333",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    marginTop: 10,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  benefitCard: {
    width: "48%",
    backgroundColor: "#F2F4F7",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },

  benefitText: {
    fontSize: 13,
    color: "#333",
  },

  stepCard: {
    flexDirection: "row",
    backgroundColor: "#F8F9FB",
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    alignItems: "flex-start",
  },

  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  stepNumberText: {
    color: "white",
    fontWeight: "bold",
  },

  stepTitle: {
    fontWeight: "600",
    marginBottom: 2,
  },

  stepDesc: {
    fontSize: 13,
    color: "#555",
  },

  bottomWrapper: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
  },

  button: {
    backgroundColor: "#111",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});