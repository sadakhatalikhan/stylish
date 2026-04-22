import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { s, vs } from 'react-native-size-matters'
import { FashionIcon, ShoppingBagIcon, WatchIcon, ShoeIcon, SunGlassesIcon } from '../asserts/Icons';

const CategoryItem = () => {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.cardStyle}>
        <WatchIcon />
      </View>
      <View style={styles.cardStyle}>
        <FashionIcon />
      </View>
      <View style={styles.cardStyle}>
        <ShoppingBagIcon />
      </View>
      <View style={styles.cardStyle}>
        <ShoeIcon />
      </View>
      <View style={styles.cardStyle}>
        <SunGlassesIcon />
      </View>
    </View>
  )
}

export default CategoryItem

const styles = StyleSheet.create({
    cardContainer: {
        marginTop: s(27),
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    cardStyle: {
        height: vs(45),
        width: s(56),
        backgroundColor: '#D8D3D3',
        borderRadius: s(8),
        alignItems: 'center',
        justifyContent: 'center',
    }
})