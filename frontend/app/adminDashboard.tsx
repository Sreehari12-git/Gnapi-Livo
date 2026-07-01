import { View, Text, Pressable, TextInput, ScrollView } from 'react-native'
import { useState } from 'react'
import { useRouter } from 'expo-router'
import {
  CalendarPlus,
  KeyRound,
  Radio,
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  Hash,
  RefreshCw,
  Shield,
} from 'lucide-react-native'

type TabKey = 'event' | 'adminPassword' | 'controlPassword'

type Tab = {
  key: TabKey
  label: string
  Icon: typeof CalendarPlus
}

const TABS: Tab[] = [
  { key: 'event', label: 'Event', Icon: CalendarPlus },
  { key: 'adminPassword', label: 'Admin', Icon: KeyRound },
  { key: 'controlPassword', label: 'Control Panel', Icon: Radio },
]

/* ------------------------------- UUID helper ------------------------------ */

function generateUUID() {
  // RFC4122-ish v4 UUID without relying on crypto.randomUUID availability in RN
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

/* ------------------------------- Shared bits ------------------------------ */

function Eyebrow({ label }: { label: string }) {
  return (
    <View className="flex-row items-center gap-2 mb-3">
      <View className="w-1.5 h-1.5 rounded-full bg-orange-500" />
      <Text className="text-orange-500 text-xs font-black tracking-[3px] uppercase">
        {label}
      </Text>
    </View>
  )
}

function FieldLabel({ children }: { children: string }) {
  return (
    <Text className="text-white/35 text-xs font-bold uppercase tracking-widest mb-2">
      {children}
    </Text>
  )
}

function Banner({ type, message }: { type: 'error' | 'success'; message: string }) {
  if (!message) return null
  const isError = type === 'error'
  return (
    <View
      className={`rounded-2xl px-4 py-3 mb-4 flex-row items-center gap-2 border ${
        isError ? 'bg-red-500/10 border-red-500/25' : 'bg-orange-500/10 border-orange-500/25'
      }`}
    >
      {isError ? (
        <AlertTriangle size={14} color="#f87171" />
      ) : (
        <CheckCircle2 size={14} color="#fb923c" />
      )}
      <Text className={`text-xs font-semibold flex-1 ${isError ? 'text-red-400' : 'text-orange-400'}`}>
        {message}
      </Text>
    </View>
  )
}

function DarkInput(props: React.ComponentProps<typeof TextInput>) {
  return (
    <TextInput
      placeholderTextColor="rgba(255,255,255,0.25)"
      className="bg-[#111623] text-white rounded-2xl px-5 py-4 border border-white/5 text-base"
      {...props}
    />
  )
}

function PrimaryButton({
  label,
  icon,
  onPress,
}: {
  label: string
  icon: React.ReactNode
  onPress: () => void
}) {
  return (
    <Pressable
      onPress={onPress}
      className="bg-orange-500 active:bg-orange-600 rounded-2xl py-4 items-center flex-row justify-center gap-2"
    >
      <Text className="text-[#0A0E16] text-base font-black tracking-wide">{label}</Text>
      {icon}
    </Pressable>
  )
}

/* ------------------------------ Create Event ----------------------------- */

function CreateEventPanel() {
  const [eventName, setEventName] = useState('')
  const [room, setRoom] = useState('')
  const [eventId, setEventId] = useState(generateUUID())
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleCreate = () => {
    if (!eventName || !room) {
      setError('Please fill in event name and room.')
      setSuccess('')
      return
    }
    setError('')
    setSuccess(`Event "${eventName}" created with ID ${eventId}.`)
    // TODO: wire up to backend / event creation API using eventId as the primary key
  }

  const regenerateId = () => {
    setEventId(generateUUID())
    setError('')
    setSuccess('')
  }

  return (
    <View>
      <Eyebrow label="Event Setup" />
      <Text className="text-white text-4xl font-black mb-2">Create Event</Text>
      <Text className="text-white/40 text-base mb-6">
        Set up a new live event and assign it a room.
      </Text>

      <Banner type="error" message={error} />
      <Banner type="success" message={success} />

      <View className="mb-4">
        <FieldLabel>Event ID</FieldLabel>
        <View className="bg-[#111623] rounded-2xl px-5 py-4 border border-white/5 flex-row items-center justify-between">
          <View className="flex-row items-center gap-2 flex-1">
            <Hash size={14} color="rgba(255,255,255,0.3)" />
            <Text className="text-white/70 text-sm" numberOfLines={1}>
              {eventId}
            </Text>
          </View>
          <Pressable onPress={regenerateId} className="ml-3 active:opacity-60">
            <RefreshCw size={16} color="#fb923c" />
          </Pressable>
        </View>
        <Text className="text-white/20 text-xs mt-1.5 ml-1">
          Auto-generated. This is the event's unique identifier.
        </Text>
      </View>

      <View className="mb-4">
        <FieldLabel>Event name</FieldLabel>
        <DarkInput
          value={eventName}
          onChangeText={(t) => {
            setEventName(t)
            setError('')
            setSuccess('')
          }}
          placeholder="e.g. Spring Finals Night"
        />
      </View>

      {/* <View className="mb-6">
        <FieldLabel>Room name</FieldLabel>
        <DarkInput
          value={room}
          onChangeText={(t) => {
            setRoom(t)
            setError('')
            setSuccess('')
          }}
          placeholder="live-switch"
        />
      </View> */}

      <PrimaryButton
        label="Create event"
        icon={<CalendarPlus size={16} color="#0A0E16" />}
        onPress={handleCreate}
      />
    </View>
  )
}

/* --------------------------- Change Password (shared UI) ------------------ */

function ChangePasswordPanel({
  eyebrow,
  title,
  subtitle,
  buttonIcon,
}: {
  eyebrow: string
  title: string
  subtitle: string
  buttonIcon: React.ReactNode
}) {
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNext, setShowNext] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = () => {
    if (!current || !next || !confirm) {
      setError('Please fill in all password fields.')
      setSuccess('')
      return
    }
    if (next.length < 8) {
      setError('New password must be at least 8 characters.')
      setSuccess('')
      return
    }
    if (next !== confirm) {
      setError('New password and confirmation do not match.')
      setSuccess('')
      return
    }
    setError('')
    setSuccess('Password updated successfully.')
    setCurrent('')
    setNext('')
    setConfirm('')
    // TODO: wire up to backend / auth API
  }

  return (
    <View>
      <Eyebrow label={eyebrow} />
      <Text className="text-white text-4xl font-black mb-2">{title}</Text>
      <Text className="text-white/40 text-base mb-6">{subtitle}</Text>

      <Banner type="error" message={error} />
      <Banner type="success" message={success} />

      <View className="mb-4">
        <FieldLabel>Current password</FieldLabel>
        <View className="relative">
          <DarkInput
            value={current}
            onChangeText={(t) => {
              setCurrent(t)
              setError('')
              setSuccess('')
            }}
            placeholder="••••••••"
            secureTextEntry={!showCurrent}
            style={{ paddingRight: 48 }}
          />
          <Pressable
            onPress={() => setShowCurrent(!showCurrent)}
            className="absolute right-4 top-0 bottom-0 items-center justify-center"
          >
            {showCurrent ? (
              <EyeOff size={18} color="rgba(255,255,255,0.3)" />
            ) : (
              <Eye size={18} color="rgba(255,255,255,0.3)" />
            )}
          </Pressable>
        </View>
      </View>

      <View className="flex-row gap-3 mb-6">
        <View className="flex-1">
          <FieldLabel>New password</FieldLabel>
          <View className="relative">
            <DarkInput
              value={next}
              onChangeText={(t) => {
                setNext(t)
                setError('')
                setSuccess('')
              }}
              placeholder="••••••••"
              secureTextEntry={!showNext}
              style={{ paddingRight: 48 }}
            />
            <Pressable
              onPress={() => setShowNext(!showNext)}
              className="absolute right-4 top-0 bottom-0 items-center justify-center"
            >
              {showNext ? (
                <EyeOff size={18} color="rgba(255,255,255,0.3)" />
              ) : (
                <Eye size={18} color="rgba(255,255,255,0.3)" />
              )}
            </Pressable>
          </View>
        </View>
        <View className="flex-1">
          <FieldLabel>Confirm new</FieldLabel>
          <DarkInput
            value={confirm}
            onChangeText={(t) => {
              setConfirm(t)
              setError('')
              setSuccess('')
            }}
            placeholder="••••••••"
            secureTextEntry
          />
        </View>
      </View>

      <PrimaryButton label="Update password" icon={buttonIcon} onPress={handleChange} />
    </View>
  )
}

/* --------------------------------- Screen --------------------------------- */

export default function AdminDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabKey>('event')

  return (
    <View className="flex-1 bg-[#0A0E16]">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          onPress={() => router.back()}
          className="flex-row items-center gap-1 mb-6 active:opacity-60 self-start"
        >
          <ChevronLeft size={16} color="rgba(255,255,255,0.4)" />
          <Text className="text-white/40 text-sm font-semibold">Back</Text>
        </Pressable>

        <View className="flex-row items-center gap-2 mb-1">
          <Shield size={18} color="#fb923c" />
          <Text className="text-orange-500 text-xs font-black tracking-[3px] uppercase">
            Admin Session
          </Text>
        </View>
        <Text className="text-white text-5xl font-black mb-2">Dashboard</Text>
        <Text className="text-white/40 text-base mb-8">
          Manage events and security settings.
        </Text>

        <View className="h-px bg-white/5 mb-8" />

        {activeTab === 'event' && <CreateEventPanel />}
        {activeTab === 'adminPassword' && (
          <ChangePasswordPanel
            eyebrow="Security"
            title="Admin Password"
            subtitle="Update the password used to access this admin panel."
            buttonIcon={<KeyRound size={16} color="#0A0E16" />}
          />
        )}
        {activeTab === 'controlPassword' && (
          <ChangePasswordPanel
            eyebrow="Security"
            title="Control Panel Password"
            subtitle="Update the broadcaster / control panel login password."
            buttonIcon={<Radio size={16} color="#0A0E16" />}
          />
        )}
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

