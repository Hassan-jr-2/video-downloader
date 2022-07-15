import * as ScopedStorage from 'react-native-scoped-storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

async function requestPermission() {
 let dir = await ScopedStorage.openDocumentTree(true);
  if (!dir) return null; // User cancelled
  await AsyncStorage.setItem("status", JSON.stringify(dir));
  return dir;
}

export async function getAndroidDir() {
  try {
    let dir = await AsyncStorage.getItem("status"); // Check if dir exists already
    if (!dir) dir = await requestPermission();
    // request new permissions & save the dir;
    else dir = JSON.parse(dir);

    const persistedUris = await ScopedStorage.getPersistedUriPermissions(); // list all persisted uris
    if (persistedUris.indexOf(dir.uri) !== -1) return dir; // Verify we still have permission
    return await requestPermission(); // request new permissions & save the dir;
  } catch (e) {
    console.log(e);
    return null;
  }
}