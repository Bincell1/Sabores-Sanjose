import React from 'react';
import { Linking, Platform, Pressable, Text, View } from 'react-native';
import { ExternalLink, MapPin } from 'lucide-react-native';
import { WebView } from 'react-native-webview';

export const MAP_EMBED_URL = 'https://www.google.com/maps?q=12.5653265,-86.9704043&z=19&output=embed';
const MAP_LINK = 'https://maps.app.goo.gl/wAX7UAVyWmec9opA7';

export function MapEmbed() {
  return <View className="mt-4 overflow-hidden rounded-[22px] border border-[#E8D3BF] bg-[#F1E9DF]">
    <View className="flex-row items-center px-4 py-3"><MapPin size={18} color="#C85A32" /><Text className="ml-2 font-bold text-cocoa">Ubicación de Sabores San José</Text></View>
    {Platform.OS === 'web'
      ? React.createElement('iframe', { src: MAP_EMBED_URL, title: 'Ubicación de Sabores San José', style: { width: '100%', height: 190, border: 0 }, loading: 'lazy', allowFullScreen: true })
      : <WebView source={{ uri: MAP_EMBED_URL }} originWhitelist={['*']} style={{ height: 190, backgroundColor: '#F1E9DF' }} />}
    <Pressable onPress={() => Linking.openURL(MAP_LINK)} className="flex-row items-center justify-center px-4 py-3"><ExternalLink size={16} color="#C85A32" /><Text className="ml-2 text-sm font-bold text-terracotta">Abrir ubicación completa</Text></Pressable>
  </View>;
}
