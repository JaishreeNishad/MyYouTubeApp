import { useState } from 'react';
import { View, TextInput, FlatList, ActivityIndicator } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MiniCard from '../components/MiniCard';
import { useSelector, useDispatch } from 'react-redux';
import { useTheme } from '@react-navigation/native';

// https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=10&q=songs&type=video&key=AIzaSyBsmP5rWQdXNtjzjUAW1UQfAYRzTSLNzuQ

function SearchScreen({ navigation }) {
  const { colors } = useTheme();
  const mycolor = colors.iconColor;
  const [value, setValue] = useState('');
  // const [miniCardData, setMiniCardDta] = useState([]);
  const dispatch = useDispatch();
  const miniCardData = useSelector(state => {
    return state.cardData;
  });
  const [loading, setLoading] = useState(false);
  const fetchData = () => {
    setLoading(true);
    fetch(
      `https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=10&q=${value}&type=video&key=AIzaSyBsmP5rWQdXNtjzjUAW1UQfAYRzTSLNzuQ`,
    )
      .then(res => res.json())
      .then(data => {
        setLoading(false);
        dispatch({ type: 'add', payload: data.items });
        // setMiniCardDta(data.items);
      });
  };
  return (
    <View>
      <View
        style={{
          padding: 10,
          flexDirection: 'row',
          gap: 5,
          elevation: 10,
          backgroundColor: colors.headerColor,
        }}
      >
        <Ionicons
          name="arrow-back"
          size={32}
          color="black"
          onPress={() => navigation.goBack()}
          style={{ color: mycolor }}
        />
        <TextInput
          value={value}
          onChangeText={text => setValue(text)}
          style={{
            borderColor: 'red',
            width: '80%',
            backgroundColor: '#e6e6e6',
          }}
        />
        <Ionicons
          style={{ color: mycolor }}
          name="send"
          size={32}
          color="black"
          onPress={() => fetchData()}
        />
      </View>
      {loading ? (
        <ActivityIndicator style={{ marginTop: 50 }} size="large" color="red" />
      ) : (
        <FlatList
          data={miniCardData}
          renderItem={({ item }) => {
            return (
              <MiniCard
                videoId={item.id.videoId}
                title={item.snippet.title}
                channel={item.snippet.channelTitle}
              />
            );
          }}
          keyExtractor={item => item.id.videoId}
        />
      )}
    </View>
  );
}

export default SearchScreen;
