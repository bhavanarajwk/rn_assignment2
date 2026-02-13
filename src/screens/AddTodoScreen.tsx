import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { useAddTodoMutation } from '../api/todoApi';

export default function AddTodoScreen() {

  const [text, setText] = useState('');
  const [addTodo, { isLoading }] = useAddTodoMutation();

  const handleAdd = async () => {

    if (!text.trim()) return;

    await addTodo({
      title: text,
      completed: false,
      userId: 1,
    });

    setText('');
  };


  return (
    <View style={{ padding: 20 }}>

      <TextInput
        placeholder="Enter Todo"
        value={text}
        onChangeText={setText}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <Button
        title={isLoading ? "Adding..." : "Add Todo"}
        onPress={handleAdd}
      />

    </View>
  );
}
