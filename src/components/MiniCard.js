import React from 'react';
import { View, Text, Image, Dimensions } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const MiniCard = () => {
  return (
    <View style={{ flexDirection: 'row', margin: 10, marginBottom: 0 }}>
      <Image
        source={{
          uri: 'https://plus.unsplash.com/premium_photo-1673697240011-76f7f9220300?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        }}
        style={{ width: '45%', height: 100 }}
      />
      <View style={{ paddingLeft: 7 }}>
        <Text
          style={{ fontSize: 18, width: Dimensions.get('screen').width / 2 }}
          ellipsizeMode="tail"
          numberOfLines={3}
        >
          this is amazzing course dshj schjhz chjszc sc zcbz zh bs gsx x xhscgb
          ssgcgc b ss bs basbc szjxb
        </Text>
        <Text style={{ fontSize: 10 }}>coders</Text>
      </View>
    </View>
  );
};

export default MiniCard;
