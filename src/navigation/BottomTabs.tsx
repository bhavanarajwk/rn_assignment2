import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import AddTodoScreen from '../screens/AddTodoScreen';
import AllTodoScreen from '../screens/AllTodoScreen';
import CompletedScreen from '../screens/CompletedScreen';
import PendingScreen from '../screens/PendingScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {

  return (
    <Tab.Navigator>

      <Tab.Screen name="Add" component={AddTodoScreen} />
      <Tab.Screen name="All" component={AllTodoScreen} />
      <Tab.Screen name="Pending" component={PendingScreen} />
      <Tab.Screen name="Completed" component={CompletedScreen} />

    </Tab.Navigator>
  );
}
