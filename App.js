import React from 'react';
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
  useTheme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import Home from './src/screens/Home';
import Search from './src/screens/Search';
import VideoPlayer from './src/screens/VideoPlayer';
import Explore from './src/screens/Explore';
import Suscribe from './src/screens/Suscribe';
import { Provider, useSelector } from 'react-redux';
import { createStore, combineReducers } from 'redux';
import { reducer } from './src/reducers/reducer';
import { themeReducer } from './src/reducers/themeReducer';

const customDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    headerColor: '#404040',
    iconColor: 'white',
    tabIcon: 'white',
  },
};
const customDefaultTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    headerColor: 'white',
    iconColor: 'black',
    tabIcon: 'red',
  },
};
const rooReducer = combineReducers({
  cardData: reducer,
  myDarkMode: themeReducer,
});
const store = createStore(rooReducer);

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

// Root Tabs
const RootHome = () => {
  const { colors } = useTheme();
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false, // 👈 Hides header on all tab screens
        tabBarActiveTintColor: colors.tabIcon, // 👈 Updated style
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ color }) => {
          let iconName;

          if (route.name === 'home') {
            iconName = 'home';
          } else if (route.name === 'explore') {
            iconName = 'explore';
          } else if (route.name === 'suscribe') {
            iconName = 'subscriptions';
          }

          return <MaterialIcons name={iconName} size={28} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="home" component={Home} />
      <Tabs.Screen name="explore" component={Explore} />
      <Tabs.Screen name="suscribe" component={Suscribe} />
    </Tabs.Navigator>
  );
};
export default () => {
  return (
    <Provider store={store}>
      <Navigation />
    </Provider>
  );
};
// App Stack
export function Navigation() {
  let currentTheme = useSelector(state => {
    return state.myDarkMode;
  });
  return (
    <Provider store={store}>
      <NavigationContainer
        theme={currentTheme ? customDarkTheme : customDefaultTheme}
      >
        <Stack.Navigator
          screenOptions={{
            headerShown: false, // 👈 Hides header on all stack screens
          }}
        >
          <Stack.Screen name="roothome" component={RootHome} />
          <Stack.Screen name="search" component={Search} />
          <Stack.Screen name="videoplayer" component={VideoPlayer} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
