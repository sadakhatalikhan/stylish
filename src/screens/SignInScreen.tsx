import { StyleSheet, Text, View, TextInput } from 'react-native'
import React from 'react'
import { scale as s, verticalScale as vs } from 'react-native-size-matters'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import LoginButton from '../components/LoginButton';
import SocialMediaBlock from '../components/SocialMediaBlock';

const SignInScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.signInHeader}>Welcome Back!</Text>
      {/* Username Field */}
      <View style={styles.textInputStyle}>
        <FontAwesome name="user" size={20} color="#626262" style={styles.leftIcon} />
        <TextInput
          placeholder="Username or Email"
          placeholderTextColor="#676767"
          style={styles.textInput}
        />
      </View>  
      {/* Password */}
      <View style={styles.textInputStyle}>
        <FontAwesome name="lock" size={20} color='#626262' style={styles.leftIcon} />
        <TextInput
          placeholder="Password"
          placeholderTextColor="#676767"
          secureTextEntry
          style={styles.textInput}/>
          <FontAwesome name="eye" size={20} color="#626262" style={styles.leftIcon} />
      </View>
      <Text style={styles.forgotPassword}>Forgot Password?</Text>
      <LoginButton />
      <SocialMediaBlock />
    </View>
  )
}

export default SignInScreen

const styles = StyleSheet.create({
    container: {
        marginLeft: s(32)
    },
    signInHeader: {
        marginTop: vs(63),
        marginRight: s(158),
        fontSize: s(28),
        color: '#000000',
        fontWeight: 'bold',
        lineHeight: vs(32),
        fontFamily: 'Montserrat',
        marginBottom: vs(36),
    },
    textInputStyle: {
        width: s(280),
        height: vs(40),
        backgroundColor: '#F3F3F3',
        borderRadius: s(10),
        paddingHorizontal: s(8),  
        marginBottom: vs(30), 
        flexDirection: 'row',
        alignItems: 'center',  
    },
    leftIcon: {
        marginRight: 10,
    },
    textInput: {
        flex: 1,
        height: 45,
    },
    forgotPassword: {
        color: '#F83758',
        fontSize: s(12),
        marginTop: vs(-25),
        marginLeft: s(180),
    }
})