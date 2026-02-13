import React from 'react';
import { FlatList, Text } from 'react-native';
import { useGetTodosQuery } from '../api/todoApi';

export default function CompletedScreen() {

  const { data } = useGetTodosQuery();

  const completed = data?.filter(t => t.completed);

  return (
    <FlatList
      data={completed}
      keyExtractor={(i) => i.id.toString()}
      renderItem={({ item }) => <Text>{item.title}</Text>}
    />
  );
}
