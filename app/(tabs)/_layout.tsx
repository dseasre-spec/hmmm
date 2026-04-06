import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import FloatingAddButton from '../../components/FloatingAddButton';

function TabBarIcon({ name, color, focused }: { name: any; color: string; focused: boolean }) {
  return (
    <View style={[styles.iconWrapper, focused && { backgroundColor: color + '20' }]}>
      <Ionicons name={name} size={22} color={color} />
    </View>
  );
}

export default function TabsLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: Colors.accent,
          tabBarInactiveTintColor: Colors.textSecondary,
          tabBarShowLabel: true,
          tabBarLabelStyle: styles.tabLabel,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, focused }) => (
              <TabBarIcon name={focused ? 'home' : 'home-outline'} color={color} focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="every"
          options={{
            title: 'Every',
            tabBarIcon: ({ focused }) => (
              <TabBarIcon
                name={focused ? 'flash' : 'flash-outline'}
                color={Colors.every}
                focused={focused}
              />
            ),
            tabBarActiveTintColor: Colors.every,
          }}
        />
        <Tabs.Screen
          name="fire"
          options={{
            title: 'Fire',
            tabBarIcon: ({ focused }) => (
              <TabBarIcon
                name={focused ? 'flame' : 'flame-outline'}
                color={Colors.fire}
                focused={focused}
              />
            ),
            tabBarActiveTintColor: Colors.fire,
          }}
        />
        <Tabs.Screen
          name="ideas"
          options={{
            title: 'Ideas',
            tabBarIcon: ({ focused }) => (
              <TabBarIcon
                name={focused ? 'bulb' : 'bulb-outline'}
                color={Colors.ideas}
                focused={focused}
              />
            ),
            tabBarActiveTintColor: Colors.ideas,
          }}
        />
        <Tabs.Screen
          name="notes"
          options={{
            title: 'Notes',
            tabBarIcon: ({ focused }) => (
              <TabBarIcon
                name={focused ? 'document-text' : 'document-text-outline'}
                color={Colors.notes}
                focused={focused}
              />
            ),
            tabBarActiveTintColor: Colors.notes,
          }}
        />
      </Tabs>
      <FloatingAddButton />
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.tabBar,
    borderTopColor: Colors.border,
    borderTopWidth: 1,
    height: 70,
    paddingBottom: 12,
    paddingTop: 8,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.3,
    marginTop: -2,
  },
  iconWrapper: {
    width: 40,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
