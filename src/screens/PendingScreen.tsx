import React from 'react';
import { FlatList, Text } from 'react-native';
import { useGetTodosQuery } from '../api/todoApi';

export default function PendingScreen() {

  const { data } = useGetTodosQuery();

  const pending = data?.filter(t => !t.completed);

  return (
    <FlatList
      data={pending}
      keyExtractor={(i) => i.id.toString()}
      renderItem={({ item }) => <Text>{item.title}</Text>}
    />
  );
}
