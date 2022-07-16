import {StyleSheet, Text, View, ScrollView, Pressable} from 'react-native';
import React, {useState, useEffect} from 'react';
import * as ScopedStorage from 'react-native-scoped-storage';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {getAndroidDir} from '../Permission';
import Video from 'react-native-video';
import DownloadScreen from './DownloadScreen';

const WVideo = ({navigation, focused, route}) => {
 
    const {videoS} = route.params;
  



  const gotoImages = () => {
    console.log("clicked");
    navigation.navigate('Image');
  };

  return (
    <ScrollView>
      <View style={styles.tobbar}>
        <Pressable style={styles.videobar}>
          <Ionicons name="videocam-outline" size={50} color={focused ? 'tomato': 'white'} />
          <Text>VIDEOS</Text>
        </Pressable>
        <Pressable style={styles.imagebar} onPress={gotoImages}>
          <Ionicons name="images-outline" size={50} color={'white'} />
          <Text>IMAGES</Text>
        </Pressable>
      </View>
      <View style={styles.view}>
        {videoS.length > 0 &&
          videoS.map((one, index) => (
            <Pressable key={index} onPress={() => {
                navigation.navigate('Downloads',{
                    link : one.uri,
                });
                
              }}>
              <Video
                source={{uri: one.uri}}
                paused={true}
                style={styles.video}
                poster={one.uri}
                posterResizeMode={'cover'}
                repeat={true}
                controls={false}
              />
            </Pressable>
          ))}
      </View>
    </ScrollView>
  );
};

export default WVideo;

const styles = StyleSheet.create({
  view: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingLeft: 15,
    backgroundColor: "#1B2430",
  },
  video: {
    width: 150,
    height: 200,
    margin: 5,
  },
  tobbar: {
    backgroundColor: '#4B8673',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
});
