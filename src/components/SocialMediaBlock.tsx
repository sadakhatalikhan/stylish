import { StyleSheet, Text, View, Linking } from 'react-native'
import React from 'react'
import { scale as s, verticalScale as vs } from 'react-native-size-matters'
import { AppleIcon, FacebookIcon, GoogleIcon } from '../asserts/Icons'

const SocialMediaBlock = () => {
  return (
    <View style={styles.container}>
      <Text style={{fontSize: s(10), color: '#575757'}}>-OR Continue with-</Text>
      <View style={{flexDirection: 'row', paddingVertical: vs(30), gap: s(10)}}>
        <GoogleIcon />
        <AppleIcon />
        <FacebookIcon />
       </View>
      <View style={{flexDirection: 'row', gap: s(5), alignItems: 'center'}}>
      <Text style={{fontSize: s(10), color: '#575757'}}>Create an Account</Text> 
      <Text style={{color: '#F83758', fontSize: 14, textDecorationLine: 'underline'}} onPress={() => Linking.openURL("#")}>Sign Up</Text>
      </View>
    </View>
  )
}

export default SocialMediaBlock

const styles = StyleSheet.create({
    container: {
        width: s(174),
        height: vs(116),
        marginTop: vs(55),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: s(10),
        marginLeft: s(53),
    }
})