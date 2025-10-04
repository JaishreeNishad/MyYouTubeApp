import { useState } from 'react';
import { View, TextInput, ScrollView } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MiniCard from '../components/MiniCard';

function SearchScreen() {
  const [value, setValue] = useState('');
  return (
    <View>
      <View
        style={{
          padding: 10,
          flexDirection: 'row',
          gap: 5,
          elevation: 10,
          backgroundColor: 'white',
        }}
      >
        <Ionicons name="arrow-back" size={32} color="black" />
        <TextInput
          value={value}
          onChangeText={text => setValue(text)}
          style={{
            borderColor: 'red',
            width: '80%',
            backgroundColor: '#e6e6e6',
          }}
        />
        <Ionicons name="send" size={32} color="black" />
      </View>
      <ScrollView>
        <MiniCard />
        <MiniCard />
        <MiniCard />
        <MiniCard />
        <MiniCard />
        <MiniCard />
        <MiniCard />
        <MiniCard />
        <MiniCard />
        <MiniCard />
        <MiniCard />
        <MiniCard />
        <MiniCard />
        <MiniCard />
        <MiniCard />
      </ScrollView>
    </View>
  );
}

export default SearchScreen;
