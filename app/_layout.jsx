import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Slot, Stack } from 'expo-router'
import { Colors } from '../constants/Colors'

const RootLayout = () => {
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.light

    return (
        <>
            <StatusBar value="auto" />
            <Stack screenOptions={{
                headerStyle: {backgroundColor: theme.navBackground},
                headerTintColor: theme.title,
            }}>
                <Stack.Screen name='index' options={{ title: 'Cool App' }} />
                <Stack.Screen name='about' options={{ title: 'About App' }} />
                <Stack.Screen name='contact' options={{ title: 'Contact Devs' }} />
            </Stack>
        </>
    )
}

export default RootLayout

const styles = StyleSheet.create({})