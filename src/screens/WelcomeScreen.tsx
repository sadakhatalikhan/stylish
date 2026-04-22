import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { scale, vs } from 'react-native-size-matters'
import { StylishLogo } from '../asserts/Icons'

const welcomeScreen = () => {
  return (
    <View style={styles.container}>
      <StylishLogo />
      <Text style={styles.text}>Stylish</Text>
    </View>
  )
}

export default welcomeScreen

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        flexDirection: 'row',
    },
    text: {
        marginLeft: scale(10),
        fontSize: scale(35),
        color: '#F83758',
        fontWeight: 700,
        fontFamily: 'LibreCaslonText',
    }
})