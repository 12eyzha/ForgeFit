import { View, Text, StyleSheet, Image } from "react-native";
import { colors } from "../../assets/theme";

export default function Profile() {
  return (
    <View style={styles.container}>
      
      {/* 👤 FOTO */}
      <Image
        source={{ uri: "https://www.gravatar.com/avatar/?d=mp" }}
        style={styles.avatar}
      />

      {/* 🏷️ NAMA */}
      <Text style={styles.name}>Rayhan</Text>
      <Text style={styles.level}>Beginner → Beast Mode</Text>

      {/* 📊 TABLE STATS */}
      <View style={styles.table}>
        
        {/* HEADER */}
        <View style={styles.rowHeader}>
          <Text style={styles.headerText}>Workout</Text>
          <Text style={styles.headerText}>Bookmark</Text>
          <Text style={styles.headerText}>Weeks</Text>
        </View>

        {/* DATA */}
        <View style={styles.rowData}>
          <Text style={styles.dataText}>12</Text>
          <Text style={styles.dataText}>5</Text>
          <Text style={styles.dataText}>3</Text>
        </View>

      </View>

      
    {/* 📊 TABEL AKTIVITAS */}
    <View style={styles.table}>
    <View style={styles.tableRowHeader}>
        <Text style={styles.headerText}>Hari</Text>
        <Text style={styles.headerText}>Workout</Text>
        <Text style={styles.headerText}>Durasi</Text>
    </View>

    <View style={styles.tableRow}>
        <Text>Senin</Text>
        <Text>Full Body</Text>
        <Text>30m</Text>
    </View>

    <View style={styles.tableRow}>
        <Text>Selasa</Text>
        <Text>HIIT</Text>
        <Text>20m</Text>
    </View>

    <View style={styles.tableRow}>
        <Text>Rabu</Text>
        <Text>Yoga</Text>
        <Text>15m</Text>
    </View>
    {/* 📝 BIO */}
      <Text style={styles.bio}>
        Konsisten hari ini, kuat besok. ForgeFit mindset
      </Text>
</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: colors.white(),
    paddingTop: 40,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
  },

  level: {
    color: colors.grey(),
    marginBottom: 20,
  },

  /* 🔥 TABLE */
  table: {
    width: "85%",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 20,
  },

  rowHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: colors.grey(0.2),
    padding: 12,
  },

  headerText: {
    fontWeight: "bold",
  },

  rowData: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    backgroundColor: colors.grey(0.05),
  },

  dataText: {
    fontSize: 18,
    fontWeight: "bold",
  },

  bio: {
    textAlign: "center",
    paddingHorizontal: 30,
    color: colors.grey(),
  },
  table: {
    width: "90%",
    marginTop: 20,
  },

  tableRowHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: colors.grey(0.2),
    padding: 10,
    borderRadius: 5,
  },

  headerText: {
    fontWeight: "bold",
  },

  tableRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    borderBottomWidth: 1,
    borderColor: colors.grey(0.2),
  },
  
});
