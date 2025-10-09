import React from 'react';
import { View, Text } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
const Header = () => {
  const navigation = useNavigation();
  return (
    <View
      style={{
        height: 45,
        backgroundColor: 'white',
        padding: 6,
        flexDirection: 'row',
        justifyContent: 'space-between',
        elevation: 4,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: '4' }}>
        <Entypo name="youtube" size={30} color="red" />
        <Text>YouTube</Text>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: '4' }}>
        <FontAwesome5 name="video" size={22} color="black" />
        <Feather
          name="search"
          size={22}
          color="black"
          onPress={() => navigation.navigate('search')}
        />
        <MaterialIcons name="account-circle" size={22} color="black" />
      </View>
    </View>
  );
};

export default Header;
