import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import { styles } from '../styles/appStyles';

export function TodoItem({ item, onEdit, onDelete }) {
  return (
    <View style={styles.todoItem}>
      <View style={styles.todoTopRow}>
        <View style={styles.todoContent}>
          <Text style={styles.todoTitle}>{item.title}</Text>
          {item.description ? (
            <Text style={styles.todoDescription} numberOfLines={3}>
              {item.description}
            </Text>
          ) : null}
        </View>

        <View style={styles.actionColumn}>
          <TouchableOpacity style={styles.actionButton} onPress={() => onEdit(item)}>
            <Text style={styles.actionButtonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={() => onDelete(item.id)}>
            <Text style={styles.actionButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}