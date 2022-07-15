import { StyleSheet, Text, View,Image, ScrollView, Pressable } from 'react-native'
import React, {useState, useEffect} from 'react'
import * as ScopedStorage from 'react-native-scoped-storage';
import {getAndroidDir} from '../Permission';
import Ionicons from 'react-native-vector-icons/Ionicons';

const WImage = ({navigation, route}) => {

    const {imageS} = route.params;

      const gotoVideos = () => {
        navigation.navigate('Video');
      };


  return (
<ScrollView>
<View style={styles.tobbar}>
        <Pressable style={styles.videobar} onPress={gotoVideos}>
          <Ionicons name="videocam-outline" size={50} color={'black'} />
        </Pressable>
        <Pressable style={styles.imagebar} >
          <Ionicons name="images-outline" size={50} color={'black'} />
        </Pressable>
      </View>
    <View style = {styles.view}>
     {imageS.length > 0 &&
        imageS.map((one, index) =>
        <Pressable key={index} onPress={() => {
            navigation.navigate('Downloads',{
                image : one.uri,
            });
            
          }}>
        <Image style={styles.image} source={{ uri:  one.uri}}/>
        </Pressable>
        )
        }
    </View>
    </ScrollView>
  )
}

export default WImage

const styles = StyleSheet.create({
    view : {
        flexDirection: "row",
        flexWrap: "wrap",
        paddingLeft: 15
    },
    image: {
        width: 150, 
        height: 100,
        margin: 5,
        objectFit: "contain"
    },
    tobbar: {
      position: 'relative',
      top: 0,
        flex: 1,
        backgroundColor: '#F5FCFF',
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
      },
})