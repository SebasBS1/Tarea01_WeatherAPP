import { Text, View, Image, StyleSheet, SectionList, FlatList, ActivityIndicator, TextInput, ScrollView } from 'react-native';
import {useState, useEffect} from 'react'
import { LinearGradient } from 'expo-linear-gradient';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const API_KEY = 'aac46a8953c5cdd3cc1cce4e1c3c3b07';

const getDayName = (dateString) => {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const date = new Date(dateString);
    return days[date.getDay()];
};

const Header = (props) => {
  return <Text style={styles.header}> {props.temp}°C </Text>;
};

const Cell = (props) => {
  return (
    <View style={styles.cell}>
      <View style={{width: 90}}> 
        <Text style={{fontSize: 19, color: 'white'}}> {props.day} </Text>
      </View>
      <View style={{flexDirection: 'column'}}>
        <Text style={{fontSize: 13, color: 'white'}}> {props.date} </Text>
        <Text style={{fontSize: 9, color: 'white'}}> {props.desc} </Text>
      </View>
      <View style={{width: 120, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 9}}>
        <View style={{width:10, alignItems: 'center'}}>
          <Image source={{ uri: `https://openweathermap.org/img/wn/${props.icon}@2x.png` }} 
        style= {styles.image}/>
        </View>
        <View style={{width: 80, alignItems: 'flex-end'}}>
          <Text style={{fontWeight:'bold', color: 'white'}}> {props.temp}°C </Text>
        </View>
      </View>
    </View>
  );
};

export default function App() {
  const[isLoading, setLoading] = useState(true);
  const[text, onChangeText] = useState("Hermosillo");
  const[state, setState] = useState(text);
  const[data, setData] = useState([]);

  const getData = async (q = state) =>{
    try{
      const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${text}&units=metric&appid=${API_KEY}`)
      const json = await response.json()
      setData(json)
      console.log(json)
    } catch(err){
      console.log(err)
    } finally {setLoading(false);}
  }

  useEffect( ()=> {
    getData(state);
  }, []);

  useEffect( () => {
    getData(state);
  }, [state]);

  useEffect(() => {
  const timer = setTimeout(() => {
    setState(text);   
  }, 1000);
  return () => clearTimeout(timer); 
}, [text]);

  return isLoading ? (
    <ActivityIndicator />
  ): (
    <LinearGradient
      colors={['#87CEFA', '#002B7A']} 
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{flex: 1}}
    >
    <SafeAreaProvider>
      <SafeAreaView>
        <ScrollView style={styles.view}>
          <TextInput
          style = {styles.input}
          onChangeText= {onChangeText}
          value={text}
          placeholder = 'Estado'
        />
        <FlatList
          data={data.list}
      
          ListHeaderComponent= {<Header style = {styles.header}temp = {data.list?.[0]?.main?.temp} />}
          renderItem={({ item }) => {
            const [date, time] = item.dt_txt.split(" ");
            const day = getDayName(date);
            return(
              <Cell 
              day = {day}
              date = {time}
              desc={item.weather[0].description}
              icon = {item.weather[0].icon}
              temp = {item.main.temp}
              />
            );}}
        />
      )}
/>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    fontSize: 40,
    fontWeight: 'bold',
    padding: 10,
    textAlign: 'center',
    color: 'white'
  },
  cell: {
    flexDirection: 'row',
    padding: 10,
    margin: 10,
    alignItems: 'center',
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    justifyContent: 'space-between',
  },
  image:{
    width: 50,
    height: 50,
  },
  input:{
    borderWidth: 2,
    borderColor: '#002B7A',
    backgroundColor: '#2E5182',
    borderRadius: 10,
    margin: 10,
    padding: 8,
    color: 'white',
    fontWeight: 'bold',
  },
  /*view:{
    backgroundColor: 'skyblue',
  },*/
});
