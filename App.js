/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */

import React, {useState, useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import DownloadScreen from './src/DownloadScreen';
import Whatsapp from './src/Whatsapp';
import type {Node} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  PermissionsAndroid,
  Platform,
  Image,
} from 'react-native';

import {
  Colors,
  DebugInstructions,
  Header,
  LearnMoreLinks,
  ReloadInstructions,
} from 'react-native/Libraries/NewAppScreen';
import RNFetchBlob from 'rn-fetch-blob';
import * as RNFS from 'react-native-fs';
import * as ScopedStorage from 'react-native-scoped-storage';
import {getAndroidDir} from './Permission';
import Fb from './Fb';

const App: () => Node = () => {
  const isDarkMode = useColorScheme() === 'dark';

  const backgroundStyle = {
    backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
  };

  //  PERMISSION =================================================================

  const requestStoragePermission = async () => {
    try {
      const granted =
        (await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE, // read permissions
          {
            title: 'Allow storage  access',
            message:
              'Cool Status Saver Wants to access storage ' +
              'so you can save pictures and videos',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        )) &&
        (await PermissionsAndroid.request(
          // write permission
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'Allow storage  access',
            message:
            'Cool Status Saver Wants to access storage ' +
            'so you can save pictures and videos',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        ));
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        // access file
        return true;
      } else {
        console.log('Camera permission denied');
        return false;
      }
    } catch (err) {
      console.warn(err);
      return false;
    }
  };
  //   END OF permission request ===========================

  const [imageS, setImage] = useState([]);
  const [videoS, setVideo] = useState([]);
  const [dis, setdis] = useState(false);

  useEffect(() => {
    const OsVer = Platform.constants['Release'];
    console.log(OsVer);
    // ANDROID VERSION 11 AND ABOVE
    if (OsVer > 10) {
      const getdir = async () => {
        await requestStoragePermission();
        await getAndroidDir().then(async res => {
          // list all fiiles in .status
          await ScopedStorage.listFiles(
            'content://com.android.externalstorage.documents/tree/primary%3AAndroid%2Fmedia%2Fcom.whatsapp%2FWhatsApp%2FMedia%2F.Statuses',
          )
            .then(res => {
              res.map(status => {
                // get extension status and differntiate videos and images
                const ex = status.uri;
                const extension = ex.slice(
                  ((ex.lastIndexOf('.') - 1) >>> 0) + 2,
                );
                if (extension === 'mp4') {
                  setVideo(prev => [...prev, status]);
                } else {
                  setImage(prev => [...prev, status]);
                }
              });
            })
            .then(() => {
              setdis(true);
            });
        });
      };
      getdir();
    } else {
      //// ANDOID VERSION 10 AND BELOW
      // RNFS
      if (requestStoragePermission()) {
        RNFS.readDir(
          '/storage/emulated/0/Android/media/com.whatsapp/WhatsApp/Media/.Statuses',
        ) // On Android, use "RNFS.DocumentDirectoryPath" (MainBundlePath is not defined)
          .then(result => {
            result.map(status => {
              // get extension status and differntiate videos and images
              const ex = status.uri;
              const extension = ex.slice(((ex.lastIndexOf('.') - 1) >>> 0) + 2);
              if (extension === 'mp4') {
                setVideo(prev => [...prev, {uri: status.path}]);
              } else {
                setImage(prev => [...prev, {uri: status.path}]);
              }
            });
          })
          .then(() => {
            setdis(true);
          });
      }
    }
  }, []);

  const Tab = createBottomTabNavigator();

  return (
    <NavigationContainer style={backgroundStyle}>
      {dis && (
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
          }}>
          <Tab.Screen
            name="Whatapp"
            component={Whatsapp}
            initialParams={{videoS: videoS, imageS: imageS}}
          />
          <Tab.Screen name="FB" component={Fb} />
        </Tab.Navigator>
      )}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({});

export default App;
