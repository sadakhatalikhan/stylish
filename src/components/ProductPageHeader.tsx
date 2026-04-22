import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { vs, s } from 'react-native-size-matters'
import { MenuIcon } from '../asserts/Icons'
import { Feather } from '@expo/vector-icons';

const ProductPageHeader = () => {
  return (
    <View style={styles.container}>
        <View style={styles.menuHolderStyle}><MenuIcon /></View>
        <View style={styles.searchHolderStyle}>
        <Feather name="search" size={20} color="black" />
        </View>
    </View>
  )
}

export default ProductPageHeader

const styles = StyleSheet.create({
    container: {
        marginTop: vs(65),
        flexDirection: 'row',
    },
    menuHolderStyle: {
        height: vs(30),
        width: s(30),
        borderRadius: s(20),
        backgroundColor: '#F3F3F3',
        alignItems: 'center',
        justifyContent: 'center',
    },
    searchHolderStyle: {
        height: vs(30),
        width: s(30),
        borderRadius: s(20),
        backgroundColor: '#F3F3F3',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: s(250),
    }
})