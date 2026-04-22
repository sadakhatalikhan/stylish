import { StyleSheet, FlatList, View } from 'react-native'
import React from 'react'
import { s, vs } from 'react-native-size-matters'
import  { WatchIcon, FashionIcon, ShoppingBagIcon, ShoeIcon, SunGlassesIcon } from '../asserts/Icons'

const ItemCategories = [
  {
    icon: <WatchIcon />,
  },
  {
    icon: <FashionIcon />,
  },
  {
    icon: <ShoppingBagIcon  />
  },
  {
    icon: <ShoeIcon />
  },
  {
    icon: <SunGlassesIcon />
  }
]

const CategoryItemList = () => {
  return (
    <View style={styles.cardContainer}>
      <FlatList 
        data={ItemCategories}
        renderItem={({item}) => (
          <View style={styles.cardStyle}>
            {item.icon}
          </View>
        )}
      />
    </View>
  )
}

export default CategoryItemList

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