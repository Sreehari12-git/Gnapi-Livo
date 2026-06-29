import { View, Text, Pressable, TextInput, ScrollView } from 'react-native'
import { useState } from 'react'
import { useRouter } from 'expo-router'

export default function Broadcaster() {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleSignIn = () => {
    if (!email || !password) {
      setError('Please enter both email and password.')
      return
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    alert('Signing in as ' + email)
  }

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
          <View className="w-10 h-10 rounded-xl bg-yellow-400/20 border border-yellow-400/40 items-center justify-center">
            <Text className="text-xl">📡</Text>
          </View>
          <Text className="text-white text-3xl font-black">Broadcaster</Text>
        </View>
        <Text className="text-white/50 text-sm ml-1 mt-1">
          Director controls — restricted access.
        </Text>
      </View>

      <View className="bg-yellow-400 px-6 py-2 flex-row justify-between items-center">
        <Text className="text-emerald-950 font-black text-xs tracking-wider">🔒 RESTRICTED AREA</Text>
        <Text className="text-emerald-950 font-black text-xs">CREDENTIALS REQUIRED</Text>
      </View>

      <View className="px-6 mt-8">
        <View className="bg-slate-800/80 rounded-3xl p-6 border border-white/10">
          <View className="flex-row items-center gap-3 mb-6">
            <View className="w-12 h-12 rounded-full bg-slate-700 border border-white/10 items-center justify-center">
              <Text className="text-2xl">🔒</Text>
            </View>
            <View>
              <Text className="text-white text-lg font-black">Broadcaster login</Text>
              <Text className="text-white/40 text-xs mt-0.5">
                Restricted area. Enter credentials to continue.
              </Text>
            </View>
          </View>

          {error !== '' && (
            <View className="bg-red-500/15 border border-red-500/30 rounded-xl px-4 py-3 mb-4">
              <Text className="text-red-400 text-xs font-semibold">⚠ {error}</Text>
            </View>
          )}

          <View className="mb-4">
            <Text className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-2">
              Email
            </Text>
            <TextInput
              value={email}
              onChangeText={(text) => {
                setEmail(text)
                setError('')
              }}
              className="bg-slate-900 text-white rounded-xl px-4 py-3 border border-white/10 text-sm"
              placeholderTextColor="rgba(255,255,255,0.25)"
              placeholder="admin@gmail.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View className="mb-6">
            <Text className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-2">
              Password
            </Text>
            <View className="relative">
              <TextInput
                value={password}
                onChangeText={(text) => {
                  setPassword(text)
                  setError('')
                }}
                className="bg-slate-900 text-white rounded-xl px-4 py-3 border border-white/10 text-sm pr-12"
                placeholderTextColor="rgba(255,255,255,0.25)"
                placeholder="••••••••"
                secureTextEntry={!showPassword}
              />
              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3"
              >
                <Text className="text-white/30 text-sm">
                  {showPassword ? '🙈' : '👁'}
                </Text>
              </Pressable>
            </View>
          </View>

          <Pressable
            onPress={handleSignIn}
            className="bg-white active:bg-white/80 rounded-2xl py-4 items-center"
          >
            <Text className="text-slate-900 text-base font-black tracking-wide">
              Sign in
            </Text>
          </Pressable>

        </View>
        <View className="flex-row items-start gap-2 mt-4 px-2">
          <Text className="text-yellow-400/60 text-xs">🔐</Text>
          <Text className="text-white/25 text-xs leading-relaxed flex-1">
            This area is restricted to authorized directors only. Unauthorized access attempts are logged.
          </Text>
        </View>
      </View>

    </ScrollView>
  )
}

