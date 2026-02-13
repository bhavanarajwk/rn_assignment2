import React from 'react';
import { FlatList, Text, View, Button } from 'react-native';
import {
  useGetTodosQuery,
  useDeleteTodoMutation
} from '../api/todoApi';

export default function AllTodoScreen() {

  const { data, isLoading } = useGetTodosQuery();
  const [deleteTodo] = useDeleteTodoMutation();

  if (isLoading) return <Text>Loading...</Text>;

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id).unwrap();
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <FlatList
      data={data}
      keyExtractor={(i) => i.id.toString()}
      renderItem={({ item }) => (

        <View style={{
          padding: 10,
          borderWidth: 1,
          marginVertical: 5
        }}>

          <Text>{item.title}</Text>

          <Button
            title="Delete"
            color="red"
            onPress={() => handleDelete(item.id)}
          />

        </View>

      )}
    />
  );
}
