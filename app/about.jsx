import { StyleSheet, Text, View, useColorScheme } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { Colors } from '../constants/Colors'

const About = () => {
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.light

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={[styles.title, {color: theme.text}]}>About Page</Text>

        <Link href="/" style={styles.btnLink}>Back to home</Link>
        </View>
    )
}

export default About

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  btnLink: {
    marginVertical: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "#1b1b1b",
    borderRadius: 8,
    color: "#fff",
  }
})