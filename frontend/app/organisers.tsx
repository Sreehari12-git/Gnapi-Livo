import { View, Text, Pressable, TextInput, ScrollView } from 'react-native'
import { useState } from 'react'
import { useRouter } from 'expo-router'
import {
  Video,
  Mic,
  MicOff,
  Radio,
  RefreshCw,
  Camera,
  Circle,
  Square,
  Lock,
  AlertTriangle,
  Eye,
  EyeOff,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react-native'
import { adminLogin } from './services/auth'

type TabKey = 'capturer' | 'commentator' | 'broadcaster' | 'admin'

type Tab = {
  key: TabKey
  label: string
  Icon: typeof Video
}

const TABS: Tab[] = [
  { key: 'capturer', label: 'Capturer', Icon: Video },
  { key: 'commentator', label: 'Commentator', Icon: Mic },
  { key: 'broadcaster', label: 'Broadcaster', Icon: Radio },
  { key: 'admin', label: 'Admin', Icon: ShieldCheck },
]

/* ----------------------------- Capturer ----------------------------- */

function CapturerPanel() {
  const [identity, setIdentity] = useState('cam-aldmmy')
  const [room, setRoom] = useState('live-switch')
  const [isLive, setIsLive] = useState(false)
  const [camera, setCamera] = useState<'front' | 'back'>('front')

  return (
    <View>
      <View className="bg-emerald-900 px-6 pt-6 pb-6">
        <View className="flex-row items-center gap-3 mb-1">
          <View className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/40 items-center justify-center">
            <Video size={20} color="#60a5fa" />
          </View>
          <Text className="text-white text-3xl font-black">Capturer</Text>
        </View>
        <Text className="text-white/50 text-sm ml-1">
          Publish your camera and microphone to the room.
        </Text>
      </View>

      <View className="bg-yellow-400 px-6 py-2 flex-row justify-between items-center">
        <View className="flex-row items-center gap-1.5">
          <Radio size={12} color="#022c22" strokeWidth={2.75} />
          <Text className="text-emerald-950 font-black text-xs tracking-wider">CAPTURE STATION</Text>
        </View>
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
            className={`flex-row items-center gap-2 px-6 py-3 rounded-xl ${isLive ? 'bg-red-500 active:bg-red-600' : 'bg-white active:bg-white/80'}`}
          >
            {isLive ? (
              <Square size={14} color="#ffffff" fill="#ffffff" />
            ) : (
              <Circle size={14} color="#dc2626" fill="#dc2626" />
            )}
            <Text className={`font-black text-sm ${isLive ? 'text-white' : 'text-slate-900'}`}>
              {isLive ? 'Stop' : 'Go Live'}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setCamera(c => c === 'front' ? 'back' : 'front')}
            className="flex-row items-center gap-2 px-4 py-3 rounded-xl border border-white/15 bg-slate-800 active:bg-slate-700"
          >
            <RefreshCw size={15} color="rgba(255,255,255,0.8)" />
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
              <Camera size={44} color="rgba(255,255,255,0.25)" />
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
            <View className="flex-row items-center gap-1.5">
              <Circle
                size={9}
                color={isLive ? '#f87171' : 'rgba(255,255,255,0.4)'}
                fill={isLive ? '#f87171' : 'rgba(255,255,255,0.4)'}
              />
              <Text className={`font-bold text-sm ${isLive ? 'text-red-400' : 'text-white/40'}`}>
                {isLive ? 'Live' : 'Idle'}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  )
}

/* --------------------------- Commentator ----------------------------- */

function CommentatorPanel() {
  const [identity, setIdentity] = useState('comm-jc2o4g')
  const [displayName, setDisplayName] = useState('Commentator')
  const [room, setRoom] = useState('live-switch')
  const [isLive, setIsLive] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [micLevel, setMicLevel] = useState(0)

  return (
    <View>
      <View className="bg-emerald-900 px-6 pt-6 pb-6">
        <View className="flex-row items-center gap-3 mb-1">
          <View className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 items-center justify-center">
            <Mic size={20} color="#c084fc" />
          </View>
          <Text className="text-white text-3xl font-black">Commentator</Text>
        </View>
        <Text className="text-white/50 text-sm ml-1 leading-relaxed mt-1">
          Send your live commentary audio into the room.{'\n'}The broadcaster picks which commentator viewers hear.
        </Text>
      </View>

      <View className="bg-yellow-400 px-6 py-2 flex-row justify-between items-center">
        <View className="flex-row items-center gap-1.5">
          <Mic size={12} color="#022c22" strokeWidth={2.75} />
          <Text className="text-emerald-950 font-black text-xs tracking-wider">COMMENTARY BOOTH</Text>
        </View>
        <View className="flex-row items-center gap-1">
          <View className={`w-2 h-2 rounded-full ${isLive ? 'bg-red-600' : 'bg-slate-600'}`} />
          <Text className="text-emerald-950 font-black text-xs">
            {isLive ? (isMuted ? 'MUTED' : 'ON AIR') : 'IDLE'}
          </Text>
        </View>
      </View>

      <View className="px-6 mt-6 gap-4">
        <View className="flex-row gap-3">
          <View className="flex-1">
            <Text className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-2">Identity</Text>
            <TextInput
              value={identity}
              onChangeText={setIdentity}
              className="bg-slate-800 text-white rounded-xl px-4 py-3 border border-white/10 text-sm"
              placeholderTextColor="rgba(255,255,255,0.3)"
              placeholder="comm-identity"
            />
          </View>
          <View className="flex-1">
            <Text className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-2">Display name</Text>
            <TextInput
              value={displayName}
              onChangeText={setDisplayName}
              className="bg-slate-800 text-white rounded-xl px-4 py-3 border border-white/10 text-sm"
              placeholderTextColor="rgba(255,255,255,0.3)"
              placeholder="Your name"
            />
          </View>
          <View className="flex-1">
            <Text className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-2">Room</Text>
            <TextInput
              value={room}
              onChangeText={setRoom}
              className="bg-slate-800 text-white rounded-xl px-4 py-3 border border-white/10 text-sm"
              placeholderTextColor="rgba(255,255,255,0.3)"
              placeholder="room-name"
            />
          </View>
        </View>

        <View className="flex-row items-center gap-3">
          <Pressable
            onPress={() => {
              setIsLive(!isLive)
              setIsMuted(false)
              setMicLevel(isLive ? 0 : 72)
            }}
            className={`flex-row items-center gap-2 px-6 py-3 rounded-xl ${isLive ? 'bg-red-500 active:bg-red-600' : 'bg-white active:bg-white/80'}`}
          >
            {isLive ? (
              <Square size={14} color="#ffffff" fill="#ffffff" />
            ) : (
              <Circle size={14} color="#dc2626" fill="#dc2626" />
            )}
            <Text className={`font-black text-sm ${isLive ? 'text-white' : 'text-slate-900'}`}>
              {isLive ? 'Stop' : 'Go Live'}
            </Text>
          </Pressable>

          {isLive && (
            <Pressable
              onPress={() => {
                setIsMuted(!isMuted)
                setMicLevel(isMuted ? 72 : 0)
              }}
              className={`flex-row items-center gap-2 px-5 py-3 rounded-xl border ${
                isMuted
                  ? 'bg-orange-500/20 border-orange-500/50 active:bg-orange-500/30'
                  : 'bg-slate-800 border-white/15 active:bg-slate-700'
              }`}
            >
              {isMuted ? (
                <MicOff size={15} color="#fb923c" />
              ) : (
                <Mic size={15} color="rgba(255,255,255,0.7)" />
              )}
              <Text className={`font-bold text-sm ${isMuted ? 'text-orange-400' : 'text-white/70'}`}>
                {isMuted ? 'Unmute' : 'Mute'}
              </Text>
            </Pressable>
          )}

          <View className="flex-row items-center gap-2 px-3 py-2 rounded-full bg-slate-800 border border-white/10">
            <View className={`w-2 h-2 rounded-full ${
              isLive && !isMuted ? 'bg-red-500' :
              isLive && isMuted  ? 'bg-orange-400' :
              'bg-slate-500'
            }`} />
            <Text className="text-white/40 text-xs">
              {isLive ? (isMuted ? 'muted' : 'on air') : 'idle'}
            </Text>
          </View>
        </View>

        <View className="bg-slate-800/80 rounded-2xl p-5 border border-white/10">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-white/60 text-sm font-semibold">Mic level</Text>
            {isMuted ? (
              <View className="flex-row items-center gap-1.5">
                <MicOff size={13} color="rgba(255,255,255,0.4)" />
                <Text className="text-white/40 text-sm">Muted</Text>
              </View>
            ) : (
              <Text className="text-white/40 text-sm">{micLevel}%</Text>
            )}
          </View>
          <View className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <View
              className={`h-2 rounded-full ${
                isMuted ? 'bg-orange-400' :
                micLevel > 80 ? 'bg-red-500' :
                micLevel > 40 ? 'bg-yellow-400' :
                'bg-emerald-500'
              }`}
              style={{ width: `${micLevel}%` }}
            />
          </View>
          <View className="flex-row justify-between mt-2">
            <Text className="text-white/20 text-xs">0%</Text>
            <Text className="text-white/20 text-xs">50%</Text>
            <Text className="text-white/20 text-xs">100%</Text>
          </View>
        </View>

        <View className="flex-row gap-3">
          <View className="flex-1 bg-slate-800/80 rounded-2xl p-4 border border-white/10">
            <Text className="text-white/40 text-xs uppercase tracking-wider mb-1">Room</Text>
            <Text className="text-white font-bold text-sm">{room || '—'}</Text>
          </View>
          <View className="flex-1 bg-slate-800/80 rounded-2xl p-4 border border-white/10">
            <Text className="text-white/40 text-xs uppercase tracking-wider mb-1">Name</Text>
            <Text className="text-white font-bold text-sm">{displayName || '—'}</Text>
          </View>
          <View className="flex-1 bg-slate-800/80 rounded-2xl p-4 border border-white/10">
            <Text className="text-white/40 text-xs uppercase tracking-wider mb-1">Status</Text>
            <View className="flex-row items-center gap-1.5">
              {isLive && isMuted && <MicOff size={13} color="#fb923c" />}
              {isLive && !isMuted && (
                <Circle size={9} color="#f87171" fill="#f87171" />
              )}
              {!isLive && (
                <Circle size={9} color="rgba(255,255,255,0.4)" fill="rgba(255,255,255,0.4)" />
              )}
              <Text className={`font-bold text-sm ${
                isLive && !isMuted ? 'text-red-400' :
                isLive && isMuted  ? 'text-orange-400' :
                'text-white/40'
              }`}>
                {isLive ? (isMuted ? 'Muted' : 'On Air') : 'Idle'}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  )
}

/* --------------------------- Broadcaster ------------------------------ */

function BroadcasterPanel() {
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
    // Authenticated director flow lives on its own gated screen.
    router.push('/broadcasterDashboard')
  }

  return (
    <View>
      <View className="bg-emerald-900 px-6 pt-6 pb-6">
        <View className="flex-row items-center gap-3 mb-1">
          <View className="w-10 h-10 rounded-xl bg-yellow-400/20 border border-yellow-400/40 items-center justify-center">
            <Radio size={20} color="#facc15" />
          </View>
          <Text className="text-white text-3xl font-black">Broadcaster</Text>
        </View>
        <Text className="text-white/50 text-sm ml-1 mt-1">
          Director controls — restricted access.
        </Text>
      </View>

      <View className="bg-yellow-400 px-6 py-2 flex-row justify-between items-center">
        <View className="flex-row items-center gap-1.5">
          <Lock size={12} color="#022c22" strokeWidth={2.75} />
          <Text className="text-emerald-950 font-black text-xs tracking-wider">RESTRICTED AREA</Text>
        </View>
        <Text className="text-emerald-950 font-black text-xs">CREDENTIALS REQUIRED</Text>
      </View>

      <View className="px-6 mt-8">
        <View className="bg-slate-800/80 rounded-3xl p-6 border border-white/10">
          <View className="flex-row items-center gap-3 mb-6">
            <View className="w-12 h-12 rounded-full bg-slate-700 border border-white/10 items-center justify-center">
              <Lock size={22} color="rgba(255,255,255,0.8)" />
            </View>
            <View>
              <Text className="text-white text-lg font-black">Broadcaster login</Text>
              <Text className="text-white/40 text-xs mt-0.5">
                Restricted area. Enter credentials to continue.
              </Text>
            </View>
          </View>

          {error !== '' && (
            <View className="bg-red-500/15 border border-red-500/30 rounded-xl px-4 py-3 mb-4 flex-row items-center gap-2">
              <AlertTriangle size={14} color="#f87171" />
              <Text className="text-red-400 text-xs font-semibold flex-1">{error}</Text>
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
                className="absolute right-4 top-0 bottom-0 items-center justify-center"
              >
                {showPassword ? (
                  <EyeOff size={18} color="rgba(255,255,255,0.35)" />
                ) : (
                  <Eye size={18} color="rgba(255,255,255,0.35)" />
                )}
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
          <ShieldAlert size={14} color="rgba(250,204,21,0.6)" style={{ marginTop: 1 }} />
          <Text className="text-white/25 text-xs leading-relaxed flex-1">
            This area is restricted to authorized directors only. Unauthorized access attempts are logged.
          </Text>
        </View>
      </View>
    </View>
  )
}

/* ------------------------------- Admin -------------------------------- */

function AdminPanel() {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false);


    const handleSignIn = async () => {
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const data = await adminLogin(email, password);

      router.replace("/adminDashboard");
    } catch (error: any) {
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError("Unable to connect to the server.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <View className="bg-emerald-900 px-6 pt-6 pb-6">
        <View className="flex-row items-center gap-3 mb-1">
          <View className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/40 items-center justify-center">
            <ShieldCheck size={20} color="#fb923c" />
          </View>
          <Text className="text-white text-3xl font-black">Admin</Text>
        </View>
        <Text className="text-white/50 text-sm ml-1 mt-1">
          Manage organisers and event configuration — restricted access.
        </Text>
      </View>

      <View className="bg-yellow-400 px-6 py-2 flex-row justify-between items-center">
        <View className="flex-row items-center gap-1.5">
          <Lock size={12} color="#022c22" strokeWidth={2.75} />
          <Text className="text-emerald-950 font-black text-xs tracking-wider">RESTRICTED AREA</Text>
        </View>
        <Text className="text-emerald-950 font-black text-xs">CREDENTIALS REQUIRED</Text>
      </View>

      <View className="px-6 mt-8">
        <View className="bg-slate-800/80 rounded-3xl p-6 border border-white/10">
          <View className="flex-row items-center gap-3 mb-6">
            <View className="w-12 h-12 rounded-full bg-slate-700 border border-white/10 items-center justify-center">
              <Users size={22} color="rgba(255,255,255,0.8)" />
            </View>
            <View>
              <Text className="text-white text-lg font-black">Admin login</Text>
              <Text className="text-white/40 text-xs mt-0.5">
                Restricted area. Enter credentials to continue.
              </Text>
            </View>
          </View>

          {error !== '' && (
            <View className="bg-red-500/15 border border-red-500/30 rounded-xl px-4 py-3 mb-4 flex-row items-center gap-2">
              <AlertTriangle size={14} color="#f87171" />
              <Text className="text-red-400 text-xs font-semibold flex-1">{error}</Text>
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
                className="absolute right-4 top-0 bottom-0 items-center justify-center"
              >
                {showPassword ? (
                  <EyeOff size={18} color="rgba(255,255,255,0.35)" />
                ) : (
                  <Eye size={18} color="rgba(255,255,255,0.35)" />
                )}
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
          <ShieldAlert size={14} color="rgba(250,204,21,0.6)" style={{ marginTop: 1 }} />
          <Text className="text-white/25 text-xs leading-relaxed flex-1">
            This area is restricted to authorized admins only. Unauthorized access attempts are logged.
          </Text>
        </View>
      </View>
    </View>
  )
}

export default function Organisers() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabKey>('capturer')

  return (
    <View className="flex-1 bg-slate-950">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 'capturer' && <CapturerPanel />}
        {activeTab === 'commentator' && <CommentatorPanel />}
        {activeTab === 'broadcaster' && <BroadcasterPanel />}
        {activeTab === 'admin' && <AdminPanel />}
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 bg-[#0D1220] border-t border-white/10 px-3 pt-2.5 pb-7">
        <View className="flex-row items-center justify-between">
          {TABS.map((tab) => {
            const isActive = tab.key === activeTab
            const { Icon } = tab
            return (
              <Pressable
                key={tab.key}
                onPress={() => setActiveTab(tab.key)}
                className="flex-1 items-center py-1.5 active:opacity-60"
              >
                <View
                  className={`w-10 h-10 rounded-xl items-center justify-center mb-1 ${
                    isActive ? 'bg-orange-500' : 'bg-transparent'
                  }`}
                >
                  <Icon size={18} color={isActive ? '#0A0E16' : 'rgba(255,255,255,0.4)'} />
                </View>
                <Text
                  className={`text-[10px] font-bold tracking-wide ${
                    isActive ? 'text-orange-400' : 'text-white/35'
                  }`}
                >
                  {tab.label}
                </Text>
              </Pressable>
            )
          })}
        </View>
      </View>
    </View>
  )
}

