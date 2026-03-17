import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import { styles } from '../styles/appStyles';

export function EmptyState({ onAdd }) {
  return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>No tasks yet</Text>
      <Text style={styles.emptyText}>
        Start with a simple task and it will appear here.
      </Text>
      <TouchableOpacity style={styles.emptyButton} onPress={onAdd}>
        <Text style={styles.emptyButtonText}>Create task</Text>
      </TouchableOpacity>
    </View>
  );
}