import { View, Text } from 'react-native'
import React from 'react'
import { MaterialIcons } from '@expo/vector-icons'

export default function Toolbar() {
    return (
        <View className="w-full h-14 flex-row items-center bg-blue-700 justify-between px-4">
            <View className="flex-row items-center gap-3">
                <MaterialIcons name={"menu"} size={24} color={"white"}/>
                <Text className='font-bold text-2xl color-white'>Tutorial 27 App</Text>
            </View>
            <View className='flex-row gap-4'>
                <MaterialIcons name={"favorite"} size={24} color={"white"}/>
                <MaterialIcons name={"search"} size={24} color={"white"}/>
                <MaterialIcons name={"more-vert"} size={24} color={"white"}/>
            </View>
        </View>
    )
}