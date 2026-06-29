import { View, Text, Pressable, TextInput, ScrollView } from 'react-native'
import { useState } from 'react'
import { useRouter } from 'expo-router'
import { ChevronLeft, LogOut, Circle } from 'lucide-react-native'

export default function BroadcasterDashboard() {
  const router = useRouter()

  const [identity, setIdentity] = useState('bcast-j4mn7t')
  const [room, setRoom] = useState('live-switch')
  const [isJoined, setIsJoined] = useState(false)

  const handleLogout = () => {
    router.replace('/broadcaster')
  }

  return (
    <ScrollView
      className="flex-1 bg-slate-950"
      contentContainerStyle={{ paddingBottom: 48 }}
      showsVerticalScrollIndicator={false}
    >
      <View className="px-6 pt-14 flex-row items-center justify-between">
        <Pressable
          onPress={() => router.push('/')}
          className="flex-row items-center gap-2"
        >
          <ChevronLeft size={18} color="rgba(255,255,255,0.6)" />
          <Text className="text-white/60 text-sm font-medium">Back to dashboard</Text>
        </Pressable>

        <Pressable onPress={handleLogout} className="flex-row items-center gap-1.5">
          <LogOut size={14} color="rgba(255,255,255,0.5)" />
          <Text className="text-white/50 text-sm font-medium">Log out</Text>
        </Pressable>
      </View>

      <View className="px-6 mt-8">
        <Text className="text-white text-3xl font-black">Broadcaster</Text>
        <Text className="text-white/50 text-sm mt-2 leading-relaxed">
          Group capturers into matches, pick which feed goes live per match, and control each match's scoreboard.
        </Text>
      </View>

      <View className="px-6 mt-8">
        <View className="flex-row gap-3">
          <View className="flex-1">
            <Text className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-2">
              Identity
            </Text>
            <TextInput
              value={identity}
              onChangeText={setIdentity}
              className="bg-slate-800 text-white rounded-xl px-4 py-3 border border-white/10 text-sm"
              placeholderTextColor="rgba(255,255,255,0.3)"
              placeholder="bcast-identity"
            />
          </View>

          <View className="flex-1">
            <Text className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-2">
              Room
            </Text>
            <TextInput
              value={room}
              onChangeText={setRoom}
              className="bg-slate-800 text-white rounded-xl px-4 py-3 border border-white/10 text-sm"
              placeholderTextColor="rgba(255,255,255,0.3)"
              placeholder="room-name"
            />
          </View>
        </View>

        <View className="flex-row items-center gap-3 mt-5">
          <Pressable
            onPress={() => setIsJoined(!isJoined)}
            className="bg-slate-50 active:bg-white/80 rounded-xl px-6 py-3"
          >
            <Text className="text-slate-900 font-black text-sm">
              {isJoined ? 'Leave room' : 'Join as Broadcaster'}
            </Text>
          </Pressable>

          <View className="flex-row items-center gap-1.5">
            <Circle
              size={8}
              color={isJoined ? '#f87171' : 'rgba(255,255,255,0.3)'}
              fill={isJoined ? '#f87171' : 'rgba(255,255,255,0.3)'}
            />
            <Text className="text-white/40 text-sm">
              {isJoined ? 'live' : 'idle'}
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}


