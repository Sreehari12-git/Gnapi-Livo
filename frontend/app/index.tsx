import { View, Text, Pressable, ScrollView } from 'react-native'
import { useState } from 'react'
import { Link } from 'expo-router'
import {
  Eye,
  Play,
  ChevronUp,
  ChevronDown,
  Video,
  Mic,
  Radio,
  Lock,
} from 'lucide-react-native'

export default function Home() {

  const [showMore, setShowMore] = useState(false)

  return (
    <ScrollView 
      className="flex-1 bg-emerald-950"
      contentContainerStyle={{ paddingBottom: 40 }}
    >

      <View className="px-6 pt-16 pb-6 items-center">
        <Text className="text-white text-4xl font-black text-center leading-tight">
          Watch the Match
        </Text>
        <Text className="text-white/50 text-sm text-center mt-3 leading-relaxed px-4">
          Multiple courts, multiple cameras — one place to watch with live scores.
        </Text>
      </View>

      <View className="mx-6 mb-6 bg-white/10 rounded-3xl p-6 items-center border border-white/15">

        <View className="w-16 h-16 rounded-full bg-yellow-400/15 border-2 border-yellow-400 items-center justify-center mb-5">
          <Eye size={28} color="#facc15" />
        </View>

        <Text className="text-white text-xl font-bold mb-2">
          Enter as Viewer
        </Text>
        <Text className="text-white/55 text-sm text-center leading-relaxed mb-6 px-2">
          See every live match in the tournament, pick one, and watch with real-time scoreboard.
        </Text>

        <Link href="/viewer" asChild>
          <Pressable className="bg-yellow-400 active:bg-yellow-500 rounded-2xl px-10 py-4 flex-row items-center gap-2">
            <Play size={18} color="#022c22" fill="#022c22" />
            <Text className="text-emerald-950 text-base font-black">
              Watch Live
            </Text>
          </Pressable>
        </Link>
      </View>

      <Pressable
        onPress={() => setShowMore(!showMore)}
        className="items-center mb-5 flex-row justify-center gap-2"
      >
        <View className="h-px flex-1 mx-6 bg-white/10" />
        <View className="flex-row items-center gap-1.5">
          <Text className="text-white/40 text-xs font-semibold tracking-widest uppercase">
            More Options
          </Text>
          {showMore ? (
            <ChevronUp size={13} color="rgba(255,255,255,0.4)" />
          ) : (
            <ChevronDown size={13} color="rgba(255,255,255,0.4)" />
          )}
        </View>
        <View className="h-px flex-1 mx-6 bg-white/10" />
      </Pressable>

      {showMore && (
        <View className="mx-6 flex-row gap-3">
          <Link href="/capturer" asChild style={{ flex: 1 }}>
            <Pressable className="bg-white/8 active:bg-white/15 rounded-2xl p-4 border border-white/10">
              <Video size={22} color="rgba(255,255,255,0.85)" style={{ marginBottom: 12 }} />
              <Text className="text-white font-bold text-sm mb-1">Capturer</Text>
              <Text className="text-white/40 text-xs leading-relaxed">
                Stream a camera feed into the room.
              </Text>
            </Pressable>
          </Link>

          <Link href="/commentator" asChild style={{ flex: 1 }}>
            <Pressable className="bg-white/8 active:bg-white/15 rounded-2xl p-4 border border-white/10">
              <Mic size={22} color="rgba(255,255,255,0.85)" style={{ marginBottom: 12 }} />
              <Text className="text-white font-bold text-sm mb-1">Commentator</Text>
              <Text className="text-white/40 text-xs leading-relaxed">
                Send live commentary audio.
              </Text>
            </Pressable>
          </Link>

          <Link href="/broadcaster" asChild style={{ flex: 1 }}>
            <Pressable className="bg-white/8 active:bg-white/15 rounded-2xl p-4 border border-white/10">
              <View className="flex-row justify-between items-start mb-3">
                <Radio size={22} color="rgba(255,255,255,0.85)" />
                <Lock size={14} color="rgba(255,255,255,0.3)" />
              </View>
              <Text className="text-white font-bold text-sm mb-1">Broadcaster</Text>
              <Text className="text-white/40 text-xs leading-relaxed">
                Director controls — restricted.
              </Text>
            </Pressable>
          </Link>
        </View>
      )}

    </ScrollView>
  )
}