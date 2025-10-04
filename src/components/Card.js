import React from 'react';
import { View, Text, Image, Dimensions } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const Card = () => {
  return (
    <View style={{ marginBottom: 20 }}>
      <Image
        source={{
          uri: 'https://plus.unsplash.com/premium_photo-1673697240011-76f7f9220300?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        }}
        style={{ width: '100%', height: 200 }}
      />
      <View style={{ flexDirection: 'row', padding: 6, gap: 5 }}>
        <View>
          <MaterialIcons name="account-circle" size={40} color="black" />
        </View>
        <View>
          <Text
            style={{ fontSize: 20, width: Dimensions.get('screen').width - 50 }}
            ellipsizeMode="tail"
            numberOfLines={2}
          >
            this is amazing course dsyd cyscg scysgcsycs csc scxcs csc scgsvvbh
            wghdgs yuxc xcyuxc xycgx cxhc
          </Text>
          <Text>this is amazing course</Text>
        </View>
      </View>
    </View>
  );
};

export default Card;
