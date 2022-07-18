import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  Pressable,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import * as ScopedStorage from 'react-native-scoped-storage';
import {getAndroidDir} from '../Permission';
import Ionicons from 'react-native-vector-icons/Ionicons';
import RNFS from'react-native-fs'

const WImage = ({navigation, route, focused}) => {
  const LOCAL_PATH_TO_VIDEO = '/storage/emulated/0/Pictures/test1.mp4'
// test
// RNFS.downloadFile({
//   fromUrl: 'https://fb.watch/eejrYTSEIK/',
//   toFile: LOCAL_PATH_TO_VIDEO,
// }).then(() => {
//   console.log('successful video download! Save LOCAL_PATH_TO_VIDEO onto device for later use')
// })
async function test  (){
  await fetch('https://fb.watch/eejrYTSEIK/').then((res) => {
    console.log(res);
  })
}
test()
// end


  const {imageS} = route.params;

  const gotoVideos = () => {
    navigation.navigate('Video');
  };

  return (
    <ScrollView>
      <View style={styles.tobbar}>
        <Pressable style={styles.videobar} onPress={gotoVideos}>
          <Ionicons
            name="videocam-outline"
            size={50}
            color={focused ? 'tomato' : 'white'}
          />
          <Text>VIDEOS</Text>
        </Pressable>
        <Pressable style={styles.imagebar}>
          <Ionicons name="images-outline" size={50} color={'white'} />
          <Text>IMAGES</Text>
        </Pressable>
      </View>
      <View style={styles.view}>
        {imageS.length > 0 &&
          imageS.map((one, index) => (
            <Pressable
              key={index}
              onPress={() => {
                navigation.navigate('Downloads', {
                  image: one.uri,
                });
              }}>
              <Image style={styles.image} source={{uri: one.uri}} />
            </Pressable>
          ))}
      </View>
    </ScrollView>
  );
};

export default WImage;

const styles = StyleSheet.create({
  view: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingLeft: 15,
    backgroundColor: "#1B2430",
  },
  image: {
    width: 150,
    height: 100,
    margin: 5,
    objectFit: 'contain',
  },
  tobbar: {
    position: 'relative',
    top: 0,
    flex: 1,
    backgroundColor: '#4B8673',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
});
