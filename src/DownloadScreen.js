import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  Image,
  Button,
  PermissionsAndroid,
} from 'react-native';
import React, {useState} from 'react';
import Video from 'react-native-video';
import VideoPlayer from 'react-native-video-controls';
import * as RNFS from 'react-native-fs';
import {getAndroidDir} from '../Permission';

const DownloadScreen = ({route, navigation}) => {
  const [success, setSuccess] = useState(false);
  const {link} = route.params;
  const {image} = route.params;

  // url of video or image
  const downLoadURL = link ? link : image;

  // file name from url
  var filename1 = downLoadURL.slice(
    ((downLoadURL.lastIndexOf('%') - 1) >>> 0) + 2,
  );
  // custom file name
  const extension = downLoadURL.slice(
    ((downLoadURL.lastIndexOf('.') - 1) >>> 0) + 2,
  );
  var d = new Date().toJSON().slice(0, 10);
  const filename2 = `${d}.${extension}`;
  //  final file name
  const file = filename1 || filename2;
  // folder for saving video or image  downloaded
  const dirname = 'StatusSaver/Status';
  const dirpath = '/storage/emulated/0/Pictures' + '/' + dirname;
  //  destination
  const des = `/storage/emulated/0/Pictures/StatusSaver/Status/${file}`; //'/storage/emulated/0/Pictures/test.mp4'

 


  //  PERMISSION =================================================================

  const requestStoragePermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        // write permission
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: 'Allow storage  access',
          message:
            'Cool Status Saver Whants to access storage' +
            'so you can save videos and images.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        return true;
      } else {
        console.log('Storage permission denied');
        return false;
      }
    } catch (err) {
      console.warn(err);
      return false;
    }
  };
  //   END OF permission request ===========================
  
//   function to download
  const downLoad = async () => {
    await RNFS.mkdir(dirpath);
    await requestStoragePermission().then(async(res) => {
      await RNFS.copyFile(downLoadURL, des);
    }).then(() => {
        setSuccess(true);
    });
  };

  return (
    <View style={styles.view}>
      {success && (
        <View style={styles.success}>
          <Text style={styles.successtext}>DOWNLOADED SUCCESSFULLY !</Text>
        </View>
      )}
      {link ? (
        <VideoPlayer
          source={{uri: link}}
          paused={false}
          videoStyle={styles.video}
          style={styles.video}
          poster={link}
          posterResizeMode={'cover'}
          repeat={true}
          controls={true}
        />
      ) : (
        <Image style={styles.image} source={{uri: image}} />
      )}

      <View style={styles.button}>
        <Button title="DOWNLOAD" color="tomato" onPress={downLoad} />
      </View>
    </View>
  );
};

export default DownloadScreen;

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
    objectFit: 'contain',
  },
  button: {
    position: 'absolute',
    bottom: 10,
    width: Dimensions.get('window').width / 1.5,
    height: 100,
    zIndex: 1,
  },
  success: {
    backgroundColor: '#4B8673',
    width: Dimensions.get('window').width,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    
  },
  successtext: {
    color: '#ffffff',
    fontSize: 20,
  },
});
