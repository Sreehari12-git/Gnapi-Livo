import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const viewer = () => {
  return (
    <View className='flex-1 justify-center items-center bg-white'>
      <Text className='text-3xl text-blue-500'>Viewer</Text>
    </View>
  )
}

export default viewer
