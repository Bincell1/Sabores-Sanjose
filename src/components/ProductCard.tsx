import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Heart, Plus } from 'lucide-react-native';
import { Product } from '../types';
import { FoodImage } from './FoodImage';
import { formatCordobas } from '../lib/currency';

export function ProductCard({ product, onPress, isFavorite = false, onToggleFavorite }: { product: Product; onPress: () => void; isFavorite?: boolean; onToggleFavorite?: () => void }) {
  const unavailable = product.available === false;
  return <Pressable onPress={unavailable ? undefined : onPress} className={`mb-4 w-[48%] rounded-[26px] bg-white p-2 shadow-sm active:opacity-80 ${unavailable ? 'opacity-75' : ''}`}>
    <View className="relative h-32 overflow-hidden rounded-[20px] bg-line"><FoodImage uri={product.image} emoji={product.emoji} className="h-full w-full" />{unavailable && <View className="absolute inset-x-2 bottom-2 items-center rounded-full bg-cocoa/90 px-2 py-1"><Text className="text-[11px] font-extrabold text-white">Agotado</Text></View>}{onToggleFavorite && <Pressable accessibilityRole="button" accessibilityLabel={isFavorite ? `Quitar ${product.name} de favoritos` : `Agregar ${product.name} de favoritos`} onPress={event => { event.stopPropagation(); onToggleFavorite(); }} className="absolute right-2 top-2 h-9 w-9 items-center justify-center rounded-full bg-white/90"><Heart size={17} color="#C85A32" fill={isFavorite ? '#C85A32' : 'none'} /></Pressable>}</View>
    <View className="px-1 pb-1 pt-3"><Text numberOfLines={1} className="font-bold text-[15px] text-cocoa">{product.name}</Text><Text numberOfLines={1} className="mt-1 text-xs text-sand">{product.description}</Text><View className="mt-3 flex-row items-center justify-between"><Text className="font-extrabold text-terracotta">{formatCordobas(product.price)}</Text><View className={`h-9 w-9 items-center justify-center rounded-full ${unavailable ? 'bg-line' : 'bg-terracotta'}`}><Plus color={unavailable ? '#9B897A' : 'white'} size={19} strokeWidth={2.8} /></View></View></View>
  </Pressable>;
}
