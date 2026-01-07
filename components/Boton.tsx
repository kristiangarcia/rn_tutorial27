import { Text, Pressable } from 'react-native'
import React from 'react'
import clsx from 'clsx'

type BotonProps = {
    texto:string
    onPress: () => void
    className ?: string
}

export default function Boton({texto,onPress,className}:BotonProps) {
    return (
        <Pressable
            onPress={onPress}
            className={clsx('px-4 py-2 rounded-md bg-blue-700 active:bg-blue-900 active:scale-90',className)}>
            <Text className='text-white text-center font-bold'>{texto}</Text>
        </Pressable>
    )
}