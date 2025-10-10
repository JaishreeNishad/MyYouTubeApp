import React from 'react';
import { View, Text, Image, Dimensions, TouchableOpacity } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation, useTheme } from '@react-navigation/native';

const Card = props => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const textColor = colors.iconColor;
  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate('videoplayer', {
          videoId: props.videoId,
          title: props.title,
        })
      }
    >
      <View style={{ marginBottom: 20 }}>
        <Image
          source={{
            uri: `https://i.ytimg.com/vi/${props.videoId}/hqdefault.jpg`,
          }}
          style={{ width: '100%', height: 200 }}
        />
        <View style={{ flexDirection: 'row', padding: 6, gap: 5 }}>
          <View>
            <MaterialIcons name="account-circle" size={40} color="black" />
          </View>
          <View>
            <Text
              style={{
                fontSize: 20,
                width: Dimensions.get('screen').width - 50,
                color: textColor,
              }}
              ellipsizeMode="tail"
              numberOfLines={2}
            >
              {props.title}
            </Text>
            <Text
              style={{
                color: textColor,
              }}
            >
              {props.channel}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default Card;
