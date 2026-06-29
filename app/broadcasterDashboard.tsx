import { View, Text, Pressable, TextInput, ScrollView } from 'react-native'
import { useState } from 'react'
import { useRouter } from 'expo-router'
import { ChevronLeft, LogOut, Video, Mic, Plus } from 'lucide-react-native'

export default function BroadcasterDashboard() {
  const router = useRouter()
  const [identity] = useState('bcast-8x585u')
  const [room] = useState('live-switch')
  const [isJoined, setIsJoined] = useState(false)
  const [matches, setMatches] = useState<number[]>([])

  const handleAddMatch = () => {
    setMatches(prev => [...prev, prev.length + 1])
  }

  return (
    <ScrollView className="flex-1 bg-white" contentContainerStyle={{ paddingBottom: 48 }}>

      {/* Header */}
      <View className="px-6 pt-14 flex-row items-center justify-between">
        <Pressable onPress={() => router.push('/')} className="flex-row items-center gap-2">
          <ChevronLeft size={18} color="#6b7280" />
          <Text className="text-gray-500 text-sm">Back to dashboard</Text>
        </Pressable>
        <Pressable onPress={() => router.replace('/broadcaster')} className="flex-row items-center gap-1.5">
          <LogOut size={14} color="#9ca3af" />
          <Text className="text-gray-400 text-sm">Log out</Text>
        </Pressable>
      </View>

      {/* Title */}
      <View className="px-6 mt-8">
        <Text className="text-black text-3xl font-bold">Broadcaster</Text>
        <Text className="text-gray-500 text-sm mt-1">
          Group capturers into matches, pick which feed goes live per match, and control each match's scoreboard.
        </Text>
      </View>

      {/* Fields */}
      <View className="px-6 mt-6 flex-row gap-3">
        <View className="flex-1">
          <Text className="text-gray-500 text-xs mb-1">Identity</Text>
          <TextInput
            value={identity}
            editable={false}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800"
          />
        </View>
        <View className="flex-1">
          <Text className="text-gray-500 text-xs mb-1">Room</Text>
          <TextInput
            value={room}
            editable={false}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800"
          />
        </View>
      </View>

      {/* Actions */}
      <View className="px-6 mt-4 flex-row items-center gap-3">
        {isJoined ? (
          <>
            <Pressable
              onPress={() => { setIsJoined(false); setMatches([]) }}
              className="bg-red-600 rounded-xl px-5 py-2.5"
            >
              <Text className="text-white font-semibold text-sm">Disconnect</Text>
            </Pressable>

            <Pressable
              onPress={handleAddMatch}
              className="border border-gray-300 rounded-xl px-4 py-2.5 flex-row items-center gap-1.5"
            >
              <Plus size={14} color="#111" />
              <Text className="text-black font-semibold text-sm">Add match</Text>
            </Pressable>

            <View className="flex-row items-center gap-1.5">
              <View className="w-2 h-2 rounded-full bg-yellow-400" />
              <Text className="text-gray-400 text-xs">
                {matches.length} match(es) · 0 cam · 0 comm · 0 in lobby
              </Text>
            </View>
          </>
        ) : (
          <Pressable
            onPress={() => setIsJoined(true)}
            className="bg-gray-900 rounded-xl px-5 py-2.5"
          >
            <Text className="text-white font-semibold text-sm">Join as Broadcaster</Text>
          </Pressable>
        )}
      </View>

      {isJoined && (
        <View className="px-6 mt-6 gap-4">

          {/* Camera lobby */}
          <View className="border border-gray-200 rounded-xl p-4">
            <View className="flex-row items-center gap-2 mb-1">
              <Video size={16} color="#111" />
              <Text className="text-black font-semibold text-base">Camera lobby</Text>
            </View>
            <Text className="text-gray-400 text-xs mb-3">Unassigned capturer feeds. Assign each one to a match.</Text>
            <View className="border border-gray-100 rounded-lg py-4 items-center">
              <Text className="text-gray-400 text-sm">No unassigned capturers.</Text>
            </View>
          </View>

          {/* Commentator lobby */}
          <View className="border border-gray-200 rounded-xl p-4">
            <View className="flex-row items-center gap-2 mb-1">
              <Mic size={16} color="#111" />
              <Text className="text-black font-semibold text-base">Commentator lobby</Text>
            </View>
            <Text className="text-gray-400 text-xs mb-3">Unassigned commentary audio feeds (optional per match).</Text>
            <View className="border border-gray-100 rounded-lg py-4 items-center">
              <Text className="text-gray-400 text-sm">No unassigned commentators.</Text>
            </View>
          </View>

          {/* Matches */}
          {matches.length === 0 ? (
            <Text className="text-center text-gray-400 text-sm mt-2">
              No matches yet. Click <Text className="font-bold text-gray-600">Add match</Text> to create one.
            </Text>
          ) : (
            matches.map(n => (
              <View key={n} className="border border-gray-200 rounded-xl p-4">
                <Text className="text-black font-semibold">Match {n}</Text>
                <Text className="text-gray-400 text-xs mt-1">No feed assigned · No commentator</Text>
              </View>
            ))
          )}
        </View>
      )}

    </ScrollView>
  )
}

