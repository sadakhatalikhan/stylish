import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { scale as s, verticalScale as vs } from "react-native-size-matters";

const ProductPageAdsCard = () => {
  return (
    <View style={styles.topContainer}>
      <View style={styles.container}>
        <Text style={styles.adsText}>20% OFF DURING THE WEEKEND</Text>
        <TouchableOpacity style={styles.getNowContainer}>
          <Text style={styles.getNowText}>Get Now</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.container1}>
        <Text style={styles.adsText}>5% OFF DURING THE WEEKDAYS</Text>
        <TouchableOpacity style={styles.getNowContainer1}>
          <Text style={styles.getNowText1}>Get Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProductPageAdsCard;

const styles = StyleSheet.create({
  topContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: s(15),
    marginTop: vs(20),
  },
  container: {
    height: vs(90),
    width: s(230),
    backgroundColor: "#F17547",
    borderRadius: 15,
    justifyContent: "center",
  },
  container1: {
    height: vs(90),
    width: s(230),
    backgroundColor: "#1383F1",
    borderRadius: 15,
    justifyContent: "center",
  },
  adsText: {
    color: "#FFFFFF",
    fontSize: s(14),
    fontWeight: 700,
    width: s(180),
    marginLeft: s(12),
  },
  getNowContainer: {
    height: vs(25),
    width: s(60),
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginTop: vs(10),
    marginLeft: s(12),
  },
  getNowContainer1: {
    height: vs(25),
    width: s(60),
    backgroundColor: "#50D63B",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginTop: vs(10),
    marginLeft: s(12),
  },
  getNowText: {
    color: "#F17547",
    fontSize: s(10),
    fontWeight: 700,
  },
  getNowText1: {
    color: "#FFFFFF",
    fontSize: s(10),
    fontWeight: 700,
  }
});
