import { StyleSheet, ImageBackground, View, Text } from "react-native";
import React from "react";
import { vs, s } from "react-native-size-matters";
import GetStartedButton from "../components/GetStartedButton";

const GetStartedScreen = () => {
  return (
    <ImageBackground
      source={require("../../assets/BackgroundImage.jpg")}
      style={styles.container}
    >
      <View style={styles.overlay} />
      <View style={styles.quoteContainer}>
        <Text style={styles.textQuote}>You want Authentic, here you go</Text>
        <Text style={styles.textLabel}>Find it here, Buy it now!</Text>
        <GetStartedButton />
      </View>
    </ImageBackground>
  );
};

export default GetStartedScreen;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Adjust the opacity as needed
  },
  quoteContainer: {
    position: "absolute",
    top: vs(450),
    left: 20,
    right: 20,
    alignItems: "center",
  },
  textQuote: {
    color: "#F2F2F2",
    fontSize: s(30),
    letterSpacing: vs(1),
    fontWeight: 500,
    textAlign: "center",
    width: s(270),
  },
  textLabel: {
    color: '#F2F2F2',
    marginTop: vs(5),
    letterSpacing: vs(1),
    fontSize: s(12),
  }
});
