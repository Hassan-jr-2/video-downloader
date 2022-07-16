import {StyleSheet, Text, View} from 'react-native';
import React, {useState, useEffect} from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WVideo from './WVideo';
import WImage from './WImage';
import DownloadScreen from './DownloadScreen';


const Whatsapp = ({route, navigation}) => {
  const Stack = createNativeStackNavigator();
  const {videoS, imageS} = route.params;

  return (
    <Stack.Navigator
    style = {styles.main}
    screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Video" component={WVideo} initialParams={{ videoS: videoS}} />
      <Stack.Screen name="Image" component={WImage} initialParams={{  imageS: imageS}}/>
      <Stack.Screen name="Downloads" component={DownloadScreen} />
    </Stack.Navigator>
  );
};

export default Whatsapp;

const styles = StyleSheet.create({
  main: {
    backgroundColor: "#1B2430",
  }
});
