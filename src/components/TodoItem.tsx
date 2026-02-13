import React from 'react';
import { View, Text, Button } from 'react-native';
import { useUpdateTodoMutation } from '../api/todoApi';

export default function TodoItem({ item }) {

  const [updateTodo] = useUpdateTodoMutation();

  return (
    <View style={{ padding: 10, borderWidth: 1, margin: 5 }}>

      <Text>{item.title}</Text>

      <Button
        title={item.completed ? "Mark Pending" : "Mark Completed"}
        onPress={() =>
          updateTodo({
            id: item.id,
            completed: !item.completed,
            title: item.title,
            userId: item.userId
          })
        }
      />

    </View>
  );
}
