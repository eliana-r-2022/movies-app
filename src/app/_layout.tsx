import React from 'react';
import { Stack, Tabs } from 'expo-router';

export default function Layout() {
  return (
      <Tabs screenOptions={{ tabBarActiveTintColor: '#000' }}>
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="movies" options={{ title: 'Movies' }} />
        <Tabs.Screen name="categories" options={{ title: 'Categories' }} />
      </Tabs>
  );
}
