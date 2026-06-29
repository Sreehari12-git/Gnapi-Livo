import { View, Text, Pressable, TextInput, ScrollView } from 'react-native'
import { useState } from 'react'
import { useRouter } from 'expo-router'

export default function Capturer() {
  const router = useRouter()

  const [identity, setIdentity] = useState('cam-aldmmy')
  const [room, setRoom] = useState('live-switch')
  const [isLive, setIsLive] = useState(false)
  const [camera, setCamera] = useState<'front' | 'back'>('front')

  return (
    <ScrollView
      className="flex-1 bg-slate-950"
      contentContainerStyle={{ paddingBottom: 48 }}
      showsVerticalScrollIndicator={false}
    >
      <View className="bg-emerald-900 px-6 pt-14 pb-6">
        <Pressable
          onPress={() => router.back()}
          className="flex-row items-center gap-2 mb-6"
        >
          <Text className="text-white/60 text-base">←</Text>
          <Text className="text-white/60 text-sm font-medium">Back to dashboard</Text>
        </Pressable>

        <View className="flex-row items-center gap-3 mb-1">
          <View className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/40 items-center justify-center">
            <Text className="text-xl">🎥</Text>
          </View>
          <Text className="text-white text-3xl font-black">Capturer</Text>
        </View>
        <Text className="text-white/50 text-sm ml-1">
          Publish your camera and microphone to the room.
        </Text>
      </View>

      <View className="bg-yellow-400 px-6 py-2 flex-row justify-between items-center">
        <Text className="text-emerald-950 font-black text-xs tracking-wider">📡 CAPTURE STATION</Text>
        <View className="flex-row items-center gap-1">
          <View className={`w-2 h-2 rounded-full ${isLive ? 'bg-red-600' : 'bg-slate-600'}`} />
          <Text className="text-emerald-950 font-black text-xs">
            {isLive ? 'STREAMING' : 'IDLE'} · {camera.toUpperCase()}
          </Text>
        </View>
      </View>

      <View className="px-6 mt-6 gap-4">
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
              placeholder="cam-identity"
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

        <View className="flex-row items-center gap-3 flex-wrap">
          <Pressable
            onPress={() => setIsLive(!isLive)}
            className={`px-6 py-3 rounded-xl ${isLive ? 'bg-red-500 active:bg-red-600' : 'bg-white active:bg-white/80'}`}
          >
            <Text className={`font-black text-sm ${isLive ? 'text-white' : 'text-slate-900'}`}>
              {isLive ? '⏹  Stop' : '⏺  Go Live'}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setCamera(c => c === 'front' ? 'back' : 'front')}
            className="flex-row items-center gap-2 px-4 py-3 rounded-xl border border-white/15 bg-slate-800 active:bg-slate-700"
          >
            <Text className="text-base">🔄</Text>
            <Text className="text-white/80 font-semibold text-sm">
              Switch to {camera === 'front' ? 'back' : 'front'} camera
            </Text>
          </Pressable>

          <View className="flex-row items-center gap-1.5 px-3 py-2 rounded-full bg-slate-800 border border-white/10">
            <View className={`w-2 h-2 rounded-full ${isLive ? 'bg-red-500' : 'bg-slate-500'}`} />
            <Text className="text-white/40 text-xs">
              {isLive ? 'live' : 'idle'} · {camera}
            </Text>
          </View>
        </View>

        <View className="bg-black rounded-3xl overflow-hidden border border-white/10"
          style={{ height: 280 }}
        >
          {!isLive ? (
            <View className="flex-1 items-center justify-center gap-3">
              <Text className="text-5xl">📷</Text>
              <Text className="text-white/30 text-sm">Camera preview will appear here</Text>
              <Text className="text-white/20 text-xs">Tap Go Live to start streaming</Text>
            </View>
          ) : (
            <View className="flex-1 items-center justify-center gap-2">
              <View className="flex-row items-center gap-2 bg-red-500/20 border border-red-500/40 px-4 py-2 rounded-full">
                <View className="w-2 h-2 rounded-full bg-red-500" />
                <Text className="text-red-400 font-bold text-sm">LIVE · {camera} camera</Text>
              </View>
              <Text className="text-white/20 text-xs mt-2">Streaming to room: {room}</Text>
            </View>
          )}
        </View>

        <View className="flex-row gap-3">
          <View className="flex-1 bg-slate-800/80 rounded-2xl p-4 border border-white/10">
            <Text className="text-white/40 text-xs uppercase tracking-wider mb-1">Room</Text>
            <Text className="text-white font-bold text-sm">{room || '—'}</Text>
          </View>
          <View className="flex-1 bg-slate-800/80 rounded-2xl p-4 border border-white/10">
            <Text className="text-white/40 text-xs uppercase tracking-wider mb-1">Identity</Text>
            <Text className="text-white font-bold text-sm">{identity || '—'}</Text>
          </View>
          <View className="flex-1 bg-slate-800/80 rounded-2xl p-4 border border-white/10">
            <Text className="text-white/40 text-xs uppercase tracking-wider mb-1">Status</Text>
            <Text className={`font-bold text-sm ${isLive ? 'text-red-400' : 'text-white/40'}`}>
              {isLive ? '🔴 Live' : '⚫ Idle'}
            </Text>
          </View>
        </View>

      </View>
    </ScrollView>
  )
}

