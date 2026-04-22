import { StyleSheet, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { scale as s, verticalScale as vs } from 'react-native-size-matters'

const GetStartedButton = () => {
  return (
    <TouchableOpacity style={styles.container}>
      <Text style={styles.text}>Get Started</Text>
    </TouchableOpacity>
  )
}

export default GetStartedButton

const styles = StyleSheet.create({
    container: {
        marginTop: vs(34),
        backgroundColor: '#F83758',
        height: vs(35),
        width: s(280),
        borderRadius: s(4),
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: '#FFFFFF',
        fontSize: s(18),
        fontWeight: 500,
    }
})