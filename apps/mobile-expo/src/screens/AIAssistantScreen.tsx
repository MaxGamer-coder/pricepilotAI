import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';

export function AIAssistantScreen() {
  const [query, setQuery] = useState('');
  
  return (
    <View className="flex-1 bg-neutral-950 pt-12 px-4">
      <View className="p-4 rounded-2xl border border-neutral-800 mb-4 bg-neutral-900">
        <Text className="text-xl font-bold text-white tracking-tight">PricePilot Core AI</Text>
        <Text className="text-xs text-neutral-400 mt-0.5">South African Multi-Store Engine</Text>
      </View>
      
      <View className="flex-row items-center mb-6 bg-neutral-900 border border-neutral-800 rounded-full px-4 py-2 mt-auto">
        <TextInput
          className="flex-1 text-white text-sm"
          placeholder="Ask e.g., Cheapest braai meat pack near me..."
          placeholderTextColor="#737373"
          value={query}
          onChangeText={setQuery}
        />
        <TouchableOpacity className="bg-blue-600 px-4 py-2 rounded-full">
          <Text className="text-white font-semibold text-xs">Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
