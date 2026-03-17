import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORAGE_KEY, defaultFormState } from './src/constants/todos';
import { EmptyState } from './src/components/EmptyState';
import { Header } from './src/components/Header';
import { TodoFormModal } from './src/components/TodoFormModal';
import { TodoItem } from './src/components/TodoItem';
import { styles } from './src/styles/appStyles';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [form, setForm] = useState(defaultFormState);

  useEffect(() => {
    loadTodos();
  }, []);

  useEffect(() => {
    saveTodos();
  }, [todos]);

  const loadTodos = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue != null) {
        setTodos(JSON.parse(jsonValue));
      }
    } catch (error) {
      console.error('Error loading todos:', error);
    }
  };

  const saveTodos = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
      console.error('Error saving todos:', error);
    }
  };

  const resetForm = () => {
    setForm(defaultFormState);
  };

  const closeModal = () => {
    setModalVisible(false);
    setEditingTodo(null);
    resetForm();
  };

  const addTodo = () => {
    if (!form.title.trim()) {
      return;
    }

    const newTodo = {
      id: Date.now().toString(),
      title: form.title.trim(),
      description: form.description.trim(),
      createdAt: new Date().toISOString(),
    };

    setTodos([newTodo, ...todos]);
    closeModal();
  };

  const updateTodo = () => {
    if (!form.title.trim() || !editingTodo) {
      return;
    }

    setTodos(
      todos.map((todo) =>
        todo.id === editingTodo.id
          ? {
              ...todo,
              title: form.title.trim(),
              description: form.description.trim(),
            }
          : todo
      )
    );

    closeModal();
  };

  const deleteTodo = (id) => {
    Alert.alert('Delete Todo', 'Are you sure you want to delete this todo?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          setTodos(todos.filter((todo) => todo.id !== id));
        },
      },
    ]);
  };

  const openEditModal = (todo) => {
    setEditingTodo(todo);
    setForm({
      title: todo.title,
      description: todo.description,
    });
    setModalVisible(true);
  };

  const openCreateModal = () => {
    setEditingTodo(null);
    resetForm();
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TodoItem
            item={item}
            onEdit={openEditModal}
            onDelete={deleteTodo}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <Header count={todos.length} />
        }
        ListEmptyComponent={<EmptyState onAdd={openCreateModal} />}
      />

      <TouchableOpacity style={styles.addButton} onPress={openCreateModal}>
        <Text style={styles.addButtonText}>New</Text>
      </TouchableOpacity>

      <TodoFormModal
        visible={modalVisible}
        editingTodo={editingTodo}
        form={form}
        onChange={setForm}
        onClose={closeModal}
        onSubmit={editingTodo ? updateTodo : addTodo}
      />
    </View>
  );
}