import React, { useCallback, useState } from 'react';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleIncrement = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  const handleToggle = useCallback(() => {
    setOpen((o) => !o);
  }, []);

  const handleOpenModal = useCallback(() => {
    router.push('/modal');
  }, [router]);

  const handleOpenLogin = useCallback(() => {
    router.push('/login');
  }, [router]);

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Hello, World!</Text>
      <Text>This is a counter: {count}</Text>
      <Pressable
        style={styles.button}
        onPress={handleIncrement}
        accessibilityRole="button"
        accessibilityLabel="Increment counter"
      >
        <Text style={styles.buttonText}>Increment</Text>
      </Pressable>
      <Text>The toggle is {open ? 'ON' : 'OFF'}</Text>
      <Pressable
        style={styles.button}
        onPress={handleToggle}
        accessibilityRole="button"
        accessibilityLabel="Toggle setting"
      >
        <Text style={styles.buttonText}>Toggle</Text>
      </Pressable>
      <Text>Have a great day!</Text>
      <Pressable
        style={styles.button}
        onPress={handleOpenModal}
        accessibilityRole="button"
        accessibilityLabel="Open modal"
      >
        <Text style={styles.buttonText}>Open Modal</Text>
      </Pressable>
      <Pressable
        style={styles.button}
        onPress={handleOpenLogin}
        accessibilityRole="button"
        accessibilityLabel="Open login"
      >
        <Text style={styles.buttonText}>Open to Login</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  headerText: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});