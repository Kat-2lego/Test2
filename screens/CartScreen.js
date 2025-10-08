import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, Button, StyleSheet } from 'react-native';
import { auth, database } from '../firebase/config';
import { ref, onValue, remove, set } from 'firebase/database';

export default function CartScreen() {
  const [cartItems, setCartItems] = useState([]);
  const user = auth.currentUser;
  if (!user) return null; 
  const userId = user.uid;

  useEffect(() => {
    const cartRef = ref(database, `carts/${userId}`);
    const unsubscribe = onValue(cartRef, (snapshot) => {
      const data = snapshot.val() || {};
      const items = Object.keys(data).map((key) => ({
        id: key,
        ...data[key],
      }));
      setCartItems(items);
    });

    return () => unsubscribe();
  }, []);

  const increment = (item) => {
    const itemRef = ref(database, `carts/${userId}/${item.id}`);
    set(itemRef, {
      title: item.title,
      price: item.price,
      image: item.image,
      quantity: item.quantity + 1,
    });
  };

  const decrement = (item) => {
    const itemRef = ref(database, `carts/${userId}/${item.id}`);
    if (item.quantity <= 1) {
      remove(itemRef);
    } else {
      set(itemRef, {
        title: item.title,
        price: item.price,
        image: item.image,
        quantity: item.quantity - 1,
      });
    }
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text>{item.title}</Text>
              <Text>${item.price}</Text>
              <Text>Qty: {item.quantity}</Text>
              <View style={{ flexDirection: 'row', marginTop: 5 }}>
                <Button title="+" onPress={() => increment(item)} />
                <Button title="-" onPress={() => decrement(item)} />
              </View>
            </View>
          </View>
        )}
      />
      <Text style={styles.total}>Total: ${totalPrice.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  item: { flexDirection: 'row', marginBottom: 10, alignItems: 'center' },
  image: { width: 80, height: 80, resizeMode: 'contain' },
  total: { fontSize: 18, fontWeight: 'bold', textAlign: 'right', marginTop: 10 },
});
