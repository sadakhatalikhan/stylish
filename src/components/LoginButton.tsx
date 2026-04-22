import { StyleSheet, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { scale as s, verticalScale as vs } from 'react-native-size-matters'

const LoginButton = () => {
  return (
    <TouchableOpacity style={styles.container}>
      <Text style={styles.loginText}>Login</Text>
    </TouchableOpacity>
  )
}

export default LoginButton

const styles = StyleSheet.create({
    container: {
        height: vs(40),
        width: s(280),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: s(4),
        backgroundColor: '#F83758',
        marginTop: vs(56)
    },
    loginText: {
        color: '#FFFFFF',
        fontSize: s(16),
    }
    
})