import {useState} from 'react';
//import {launchImageLibrary} from 'react-native-image-picker';
import * as ImagePicker from 'react-native-image-picker';
//import ImagePicker from 'react-native-image-crop-picker';

export default function useImagesPicker() {
  const [file, setFile] = useState([]);

  const pickImage = async() => {
    try {
      const result = await ImagePicker.launchImageLibrary({
        mediaType: 'photo',
        selectionLimit: 5,
        //allowsEditing: true,
        //allowsMultipleSelection: true,
        quality: 0.5,
      });
  const assets = result && result.assets ? result.assets : [];
  setFile(assets);
  return assets;
    } catch (error) {
      if (process.env.NODE_ENV === 'development') console.warn('useImagesPicker pickImage error', error);
    }
  };
  const openCamera = async() => {
    try {
     
      const result = await ImagePicker.launchCamera({
        quality: 0.5,
      });
  const assets = result && result.assets ? result.assets : [];
  setFile(assets);
  return assets;
    } catch (error) {
      if (process.env.NODE_ENV === 'development') console.warn('useImagesPicker openCamera error', error);
    }
  };

  const clearFile = () => {
    setFile([]);
  };
  return {file, pickImage,openCamera, clearFile};
}
