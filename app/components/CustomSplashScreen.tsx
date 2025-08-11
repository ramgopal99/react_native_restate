import React from 'react';
import { Image, View } from 'react-native';

export default function CustomSplashScreen() {
  return (
    <View className="flex-1 bg-white">
      <View className="items-center justify-center h-full">
        <Image 
          source={require('@/assets/images/splash.png')}
          className="w-full h-full"
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

