import React from 'react';
import { Text, View } from 'react-native';

import { styles } from '../styles/appStyles';

export function Header({ count }) {
  return (
    <View style={styles.header}>
      <Text style={styles.eyebrow}>Simple Todo</Text>
      <Text style={styles.headerTitle}>Your tasks</Text>
      <Text style={styles.headerSubtitle}>{count} items in the list</Text>
    </View>
  );
}