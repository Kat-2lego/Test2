import React from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';
import { auth, database } from '../firebase/config';
import { ref, get, set } from 'firebase/database';

export default function ProductDetailScreen({ route }) {
  const { product } = route.params;

  const addToCart = async () => {
    const user = auth.currentUser;
    if (!user) {
      alert('You must be logged in to add to cart!');
      return;
    }

    const userId = user.uid;
    const cartRef = ref(database, `carts/${userId}/${product.id}`);

    try {
      const snapshot = await get(cartRef);
      let quantity = 1;
      if (snapshot.exists()) {
        quantity = snapshot.val().quantity + 1;
      }

      await set(cartRef, {
        title: product.title,
        price: product.price,
        image: product.image,
        quantity,
      });

      alert('Added to cart!');
    } catch (err) {
      console.log('Error adding to cart:', err);
      alert('Failed to add to cart.');
    }
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>${product.price}</Text>
      <Text>{product.description}</Text>
      <Button title="Add to Cart" onPress={addToCart} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  image: { width: '100%', height: 300, resizeMode: 'contain', marginBottom: 10 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  price: { fontSize: 16, marginBottom: 10 },
});
