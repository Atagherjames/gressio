import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Index= () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Material Screen</Text>
      {/* Your material screen content goes here */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default Index;
