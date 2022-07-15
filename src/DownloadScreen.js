import { StyleSheet, Text, View, Dimensions, Image, Button } from 'react-native'
import React, {useState} from 'react'
import Video from 'react-native-video';
import VideoPlayer from 'react-native-video-controls';
import * as RNFS from 'react-native-fs';

const DownloadScreen = ({ route, navigation }) => {
  
    const [success, setSuccess] = useState(false);
    const { link } = route.params;
    const { image } = route.params;
    const downLoadURL = link ? link : image
    const des = '/storage/emulated/0/Noma'
    
    const downLoad = ()=>{
        console.log("======== downLoad ========");
        RNFS.copyFile(downLoadURL, des).then(res=>{
          setSuccess(true);
        })
    }

  return (
    <View style = {styles.view}>
        {success && 
        <View style = {styles.success}>
            <Text style = {styles.successtext}>DOWNLOADED SUCCESSFULLY</Text>
        </View>
        }
        {link 
        ?
        <VideoPlayer
                source={{uri: link}}
                paused={false}
                videoStyle={styles.video}
                style = {styles.video}
                poster={link}
                posterResizeMode={'cover'}
                repeat={true}
                controls={true}
              />
              :
              <Image style={styles.image} source={{ uri:  image}}/>
        }
        
        <View    style = {styles.button}>
        <Button
        title="DOWNLOAD"
        color="tomato"
        onPress={downLoad}
        />
        </View>
         
    </View>
  )
}

export default DownloadScreen

const styles = StyleSheet.create({
    view: {
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
       
    },
    video: {
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
        zIndex: 1,
       
    },
    image: {
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
        objectFit: "contain"
    },
    button: {
        position: 'absolute',
        bottom: 10,
        width: Dimensions.get('window').width/1.5,
        height: 100,
        zIndex: 1,
    },
    success: {
        backgroundColor: "green",
        width: Dimensions.get('window').width,
        height: 100,
    },
    successtext: {
        color: "#ffffff",
    }

})