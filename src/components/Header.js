import React from 'react';
import { View, Text } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation, useTheme } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
const Header = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { colors } = useTheme();
  const mycolor = colors.iconColor;
  const currentTheme = useSelector(state => {
    return state.myDarkMode;
  });
  return (
    <View
      style={{
        height: 50,
        backgroundColor: colors.headerColor,
        padding: 6,
        flexDirection: 'row',
        justifyContent: 'space-between',
        elevation: 4,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: '4' }}>
        <Entypo name="youtube" size={30} color="red" />
        <Text color={mycolor}>YouTube</Text>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: '4' }}>
        <FontAwesome5 name="video" size={22} color={mycolor} />
        <Feather
          name="search"
          size={22}
          color={mycolor}
          onPress={() => navigation.navigate('search')}
        />
        <MaterialIcons
          name="account-circle"
          size={22}
          color={mycolor}
          onPress={() =>
            dispatch({ type: 'change_theme', payload: !currentTheme })
          }
        />
      </View>
    </View>
  );
};

export default Header;
