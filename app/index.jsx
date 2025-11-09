import { StyleSheet, Text, View, Image } from 'react-native'
import Logo from '../assets/favicon.png'
import { Link } from 'expo-router'

const Home = () => {
  return (
    <View style={styles.container}>

      <Image source={Logo} style={styles.image}/>

      <Text style={[styles.title, {color: 'purple'}]}>The Number 1</Text>

      <Text style={{ marginTop: 10, marginBottom: 30 }}>
        Reading List App
      </Text>

      <Link href="/about" style={styles.btnLink}>Go to About</Link>

      <Link href="/contact" style={styles.btnLink}>Go to Contact</Link>

    </View>
  )
}

export default Home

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
  image: {
    marginVertical: 20,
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