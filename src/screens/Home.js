import { View, ScrollView } from 'react-native';
import Header from '../components/Header';
import Card from '../components/Card';
function HomeScreen() {
  return (
    <View style={{ flex: 1 }}>
      <Header />
      <ScrollView>
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
      </ScrollView>
    </View>
  );
}

export default HomeScreen;
