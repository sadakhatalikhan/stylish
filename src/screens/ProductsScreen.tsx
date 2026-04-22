import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ProductPageHeader from '../components/ProductPageHeader'
import { scale as s, vs } from 'react-native-size-matters'
import { HandIcon } from '../asserts/Icons'
import ProductPageAdsListing from '../components/ProductPageAdsListing'
import ProductPageAdsCard from '../components/ProductPageAdsCard'
import CategoryItemList from '../components/CategoryItemList'
import CategoryItem from '../components/CategoryItem'
import Product from '../components/Product'

const ProductsScreen = () => {
  return (
    <View style={styles.container}>
      <ProductPageHeader />
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Hello Sada</Text>
        <HandIcon />
      </View>
      <Text style={{marginTop: vs(5), fontSize: s(10)}}>Let’s start shopping!</Text>  
      <ProductPageAdsCard />
      <View style={styles.categoryText}>
        <Text style={{fontSize: 17, fontWeight: '500'}}>Top Categories</Text>
        <Text style={{color: '#F17547'}}>See All</Text>
      </View>
      <CategoryItemList />
      <Product />
    </View>
  )
}

export default ProductsScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        marginLeft: s(23)
    },
    titleContainer: {
        marginTop: s(27),
        flexDirection: 'row',
        alignItems: 'center',
    },
    title: {
        fontSize: s(15),
        color: '#000000',
        marginRight: s(5),
    },
    categoryText: {
        marginTop: vs(20),
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginRight: s(23),
    }
})