import { View, Text, Pressable, TextInput, ScrollView } from 'react-native'
import { useState } from 'react'
import { useRouter } from 'expo-router'
import {
  ChevronLeft,
  LogOut,
  Video,
  Mic,
  Plus,
  Volume2,
  VolumeX,
  Trash2,
  Minus,
  Repeat,
  EyeOff,
  Eye,
  RotateCcw,
  Trophy,
} from 'lucide-react-native'

type Server = 'A' | 'B'

interface ScoreState {
  nameA: string
  nameB: string
  pointsA: number
  pointsB: number
  gamesA: number
  gamesB: number
  server: Server
  gameNumber: number
  visible: boolean
}

interface MatchState {
  id: number
  name: string
  audioOn: boolean
  commentaryMuted: boolean
  winner: 'A' | 'B' | null
  score: ScoreState
}

const createScore = (): ScoreState => ({
  nameA: 'Team A',
  nameB: 'Team B',
  pointsA: 0,
  pointsB: 0,
  gamesA: 0,
  gamesB: 0,
  server: 'A',
  gameNumber: 1,
  visible: true,
})

const createMatch = (n: number): MatchState => ({
  id: n,
  name: `Match ${n}`,
  audioOn: true,
  commentaryMuted: false,
  winner: null,
  score: createScore(),
})

export default function BroadcasterDashboard() {
  const router = useRouter()
  const [identity] = useState('bcast-8x585u')
  const [room] = useState('live-switch')
  const [isJoined, setIsJoined] = useState(false)
  const [matches, setMatches] = useState<MatchState[]>([])
  const [nextId, setNextId] = useState(1)

  const handleAddMatch = () => {
    setMatches(prev => [...prev, createMatch(nextId)])
    setNextId(id => id + 1)
  }

  const removeMatch = (id: number) => {
    setMatches(prev => prev.filter(m => m.id !== id))
  }

  const updateMatch = (id: number, updater: (m: MatchState) => MatchState) => {
    setMatches(prev => prev.map(m => (m.id === id ? updater(m) : m)))
  }

  const updateScore = (id: number, updater: (s: ScoreState) => ScoreState) => {
    updateMatch(id, m => ({ ...m, score: updater(m.score) }))
  }

  const addPoint = (id: number, player: Server) => {
    updateScore(id, s => ({
      ...s,
      pointsA: player === 'A' ? s.pointsA + 1 : s.pointsA,
      pointsB: player === 'B' ? s.pointsB + 1 : s.pointsB,
    }))
  }

  const subtractPoint = (id: number, player: Server) => {
    updateScore(id, s => ({
      ...s,
      pointsA: player === 'A' ? Math.max(0, s.pointsA - 1) : s.pointsA,
      pointsB: player === 'B' ? Math.max(0, s.pointsB - 1) : s.pointsB,
    }))
  }

  const winGame = (id: number, player: Server) => {
    updateScore(id, s => ({
      ...s,
      gamesA: player === 'A' ? s.gamesA + 1 : s.gamesA,
      gamesB: player === 'B' ? s.gamesB + 1 : s.gamesB,
      pointsA: 0,
      pointsB: 0,
      gameNumber: s.gameNumber + 1,
      server: s.server === 'A' ? 'B' : 'A',
    }))
  }

  const swapServer = (id: number) => {
    updateScore(id, s => ({ ...s, server: s.server === 'A' ? 'B' : 'A' }))
  }

  const toggleVisible = (id: number) => {
    updateScore(id, s => ({ ...s, visible: !s.visible }))
  }

  const resetScore = (id: number) => {
    updateScore(id, () => createScore())
  }

  const clearLive = (id: number) => {
    updateMatch(id, m => ({ ...m, winner: null, score: createScore() }))
  }

  const declareWinner = (id: number, player: 'A' | 'B') => {
    updateMatch(id, m => ({ ...m, winner: player }))
  }

  const toggleAudio = (id: number) => {
    updateMatch(id, m => ({ ...m, audioOn: !m.audioOn }))
  }

  const toggleCommentaryMute = (id: number) => {
    updateMatch(id, m => ({ ...m, commentaryMuted: !m.commentaryMuted }))
  }

  const renameMatch = (id: number, name: string) => {
    updateMatch(id, m => ({ ...m, name }))
  }

  const renamePlayer = (id: number, player: Server, name: string) => {
    updateScore(id, s => ({
      ...s,
      nameA: player === 'A' ? name : s.nameA,
      nameB: player === 'B' ? name : s.nameB,
    }))
  }

  return (
    <ScrollView className="flex-1 bg-white" contentContainerStyle={{ paddingBottom: 48 }}>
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

      <View className="px-6 mt-8">
        <Text className="text-black text-3xl font-bold">Broadcaster</Text>
        <Text className="text-gray-500 text-sm mt-1">
          Group capturers into matches, pick which feed goes live per match, and control each match's scoreboard.
        </Text>
      </View>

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

          {matches.length === 0 ? (
            <Text className="text-center text-gray-400 text-sm mt-2">
              No matches yet. Click <Text className="font-bold text-gray-600">Add match</Text> to create one.
            </Text>
          ) : (
            matches.map(match => {
              const { score } = match
              return (
                <View key={match.id} className="border border-gray-200 rounded-xl p-4 gap-4">
                  <View className="flex-row flex-wrap items-center gap-3">
                    <TextInput
                      value={match.name}
                      onChangeText={t => renameMatch(match.id, t)}
                      className="border border-gray-200 rounded-lg px-3 py-2 text-base font-semibold text-black"
                      style={{ minWidth: 140, flexGrow: 1, flexBasis: 140 }}
                    />
                    <Text className="text-gray-400 text-sm">
                      0 feed(s) · {match.winner ? `${match.winner === 'A' ? score.nameA : score.nameB} won` : 'no live feed'}
                    </Text>
                    <View className="flex-row flex-wrap items-center gap-2">
                      <Pressable
                        onPress={() => toggleAudio(match.id)}
                        className="border border-gray-200 rounded-lg px-3 py-2 flex-row items-center gap-1.5"
                      >
                        {match.audioOn ? (
                          <Volume2 size={14} color="#111" />
                        ) : (
                          <VolumeX size={14} color="#9ca3af" />
                        )}
                        <Text className="text-black text-xs font-medium">
                          Court audio {match.audioOn ? 'on' : 'off'}
                        </Text>
                      </Pressable>
                      <Pressable
                        onPress={() => clearLive(match.id)}
                        className="border border-gray-200 rounded-lg px-3 py-2"
                      >
                        <Text className="text-gray-500 text-xs font-medium">Clear live</Text>
                      </Pressable>
                      <Pressable
                        onPress={() => removeMatch(match.id)}
                        className="border border-gray-200 rounded-lg px-3 py-2 flex-row items-center gap-1.5"
                      >
                        <Trash2 size={14} color="#111" />
                        <Text className="text-black text-xs font-medium">Remove</Text>
                      </Pressable>
                    </View>
                  </View>

                  <View className="border border-blue-100 bg-blue-50/40 rounded-lg px-4 py-3 flex-row flex-wrap items-center gap-3">
                    <Text className="text-gray-600 text-xs" style={{ minWidth: 160, flexGrow: 1, flexBasis: 160 }}>
                      When the match is over, declare the winner — the live feed will stop and viewers will see the result.
                    </Text>
                    <View className="flex-row flex-wrap items-center gap-2">
                      <Pressable
                        onPress={() => declareWinner(match.id, 'A')}
                        className={`rounded-lg px-3 py-2 flex-row items-center gap-1.5 ${match.winner === 'A' ? 'bg-amber-100' : 'bg-gray-100'}`}
                      >
                        <Trophy size={14} color="#b45309" />
                        <Text className="text-black text-xs font-semibold">{score.nameA} wins</Text>
                      </Pressable>
                      <Pressable
                        onPress={() => declareWinner(match.id, 'B')}
                        className={`rounded-lg px-3 py-2 flex-row items-center gap-1.5 ${match.winner === 'B' ? 'bg-amber-100' : 'bg-gray-100'}`}
                      >
                        <Trophy size={14} color="#b45309" />
                        <Text className="text-black text-xs font-semibold">{score.nameB} wins</Text>
                      </Pressable>
                    </View>
                  </View>

                  {match.winner ? (
                    <View className="border border-gray-100 rounded-lg py-6 items-center">
                      <Text className="text-black font-semibold text-base">
                        {match.winner === 'A' ? score.nameA : score.nameB} won the match
                      </Text>
                      <Text className="text-gray-400 text-xs mt-1">
                        Live feed stopped. Viewers are seeing the final result.
                      </Text>
                    </View>
                  ) : (
                    <>
                      <View className="border border-gray-100 rounded-lg py-4 items-center">
                        <Text className="text-gray-400 text-sm">Assign capturers from the lobby above.</Text>
                      </View>

                      <View className="border border-gray-200 rounded-xl p-4">
                        <View className="flex-row items-center justify-between mb-3">
                          <View className="flex-row items-center gap-2">
                            <Mic size={16} color="#111" />
                            <Text className="text-black font-semibold text-base">Commentary</Text>
                            <Text className="text-gray-400 text-xs">optional</Text>
                          </View>
                          <Pressable
                            onPress={() => toggleCommentaryMute(match.id)}
                            className="border border-gray-200 rounded-lg px-3 py-1.5 flex-row items-center gap-1.5"
                          >
                            {match.commentaryMuted ? (
                              <VolumeX size={14} color="#9ca3af" />
                            ) : (
                              <Mic size={14} color="#9ca3af" />
                            )}
                            <Text className="text-gray-400 text-xs font-medium">
                              {match.commentaryMuted ? 'Unmute' : 'Mute'}
                            </Text>
                          </Pressable>
                        </View>
                        <View className="border border-gray-100 rounded-lg py-4 items-center">
                          <Text className="text-gray-400 text-sm">
                            No commentator assigned. Assign one from the commentator lobby above.
                          </Text>
                        </View>
                      </View>

                      <View className="border border-gray-200 rounded-xl p-4">
                        <View className="flex-row flex-wrap items-center justify-between gap-3 mb-3">
                          <View>
                            <Text className="text-black font-semibold text-base">Scoreboard</Text>
                            <Text className="text-gray-400 text-xs mt-0.5">
                              Game {score.gameNumber} · server: {score.server === 'A' ? score.nameA : score.nameB}
                            </Text>
                          </View>
                          <View className="flex-row flex-wrap items-center gap-2">
                            <Pressable
                              onPress={() => swapServer(match.id)}
                              className="border border-gray-200 rounded-lg px-3 py-2 flex-row items-center gap-1.5"
                            >
                              <Repeat size={14} color="#111" />
                              <Text className="text-black text-xs font-medium">Swap server</Text>
                            </Pressable>
                            <Pressable
                              onPress={() => toggleVisible(match.id)}
                              className="border border-gray-200 rounded-lg px-3 py-2 flex-row items-center gap-1.5"
                            >
                              {score.visible ? (
                                <EyeOff size={14} color="#111" />
                              ) : (
                                <Eye size={14} color="#111" />
                              )}
                              <Text className="text-black text-xs font-medium">
                                {score.visible ? 'Hide' : 'Show'}
                              </Text>
                            </Pressable>
                            <Pressable
                              onPress={() => resetScore(match.id)}
                              className="border border-gray-200 rounded-lg px-3 py-2 flex-row items-center gap-1.5"
                            >
                              <RotateCcw size={14} color="#111" />
                              <Text className="text-black text-xs font-medium">Reset</Text>
                            </Pressable>
                          </View>
                        </View>

                        {score.visible && (
                          <View className="flex-row flex-wrap gap-3">
                            <View className="bg-gray-50 border border-gray-200 rounded-xl p-3" style={{ minWidth: 220, flexGrow: 1, flexBasis: 220 }}>
                              <View className="flex-row flex-wrap items-center justify-between bg-gray-100 rounded-lg px-3 py-2 mb-3 gap-2">
                                <TextInput
                                  value={score.nameA}
                                  onChangeText={t => renamePlayer(match.id, 'A', t)}
                                  className="text-black font-medium text-sm"
                                  style={{ minWidth: 90, flexGrow: 1, flexBasis: 90 }}
                                />
                                {score.server === 'A' && (
                                  <View className="bg-gray-900 rounded px-2 py-0.5">
                                    <Text className="text-white text-[10px] font-bold tracking-wide">SERVE</Text>
                                  </View>
                                )}
                              </View>
                              <View className="flex-row items-end justify-between mb-3">
                                <Text className="text-black text-4xl font-bold">{score.pointsA}</Text>
                                <Text className="text-gray-500 text-xs">
                                  Games won: <Text className="text-black font-semibold">{score.gamesA}</Text>
                                </Text>
                              </View>
                              <View className="flex-row items-center gap-2">
                                <Pressable
                                  onPress={() => subtractPoint(match.id, 'A')}
                                  className="border border-gray-200 rounded-lg px-3 py-2.5 bg-white"
                                >
                                  <Minus size={14} color="#111" />
                                </Pressable>
                                <Pressable
                                  onPress={() => addPoint(match.id, 'A')}
                                  className="flex-1 bg-gray-900 rounded-lg py-2.5 flex-row items-center justify-center gap-1.5"
                                >
                                  <Plus size={14} color="#fff" />
                                  <Text className="text-white font-semibold text-sm">Point</Text>
                                </Pressable>
                                <Pressable
                                  onPress={() => winGame(match.id, 'A')}
                                  className="border border-gray-200 rounded-lg px-3 py-2.5 bg-white"
                                >
                                  <Text className="text-black text-xs font-semibold">Win game</Text>
                                </Pressable>
                              </View>
                            </View>

                            <View className="bg-gray-50 border border-gray-200 rounded-xl p-3" style={{ minWidth: 220, flexGrow: 1, flexBasis: 220 }}>
                              <View className="flex-row flex-wrap items-center justify-between bg-gray-100 rounded-lg px-3 py-2 mb-3 gap-2">
                                <TextInput
                                  value={score.nameB}
                                  onChangeText={t => renamePlayer(match.id, 'B', t)}
                                  className="text-black font-medium text-sm"
                                  style={{ minWidth: 90, flexGrow: 1, flexBasis: 90 }}
                                />
                                {score.server === 'B' && (
                                  <View className="bg-gray-900 rounded px-2 py-0.5">
                                    <Text className="text-white text-[10px] font-bold tracking-wide">SERVE</Text>
                                  </View>
                                )}
                              </View>
                              <View className="flex-row items-end justify-between mb-3">
                                <Text className="text-black text-4xl font-bold">{score.pointsB}</Text>
                                <Text className="text-gray-500 text-xs">
                                  Games won: <Text className="text-black font-semibold">{score.gamesB}</Text>
                                </Text>
                              </View>
                              <View className="flex-row items-center gap-2">
                                <Pressable
                                  onPress={() => subtractPoint(match.id, 'B')}
                                  className="border border-gray-200 rounded-lg px-3 py-2.5 bg-white"
                                >
                                  <Minus size={14} color="#111" />
                                </Pressable>
                                <Pressable
                                  onPress={() => addPoint(match.id, 'B')}
                                  className="flex-1 bg-gray-900 rounded-lg py-2.5 flex-row items-center justify-center gap-1.5"
                                >
                                  <Plus size={14} color="#fff" />
                                  <Text className="text-white font-semibold text-sm">Point</Text>
                                </Pressable>
                                <Pressable
                                  onPress={() => winGame(match.id, 'B')}
                                  className="border border-gray-200 rounded-lg px-3 py-2.5 bg-white"
                                >
                                  <Text className="text-black text-xs font-semibold">Win game</Text>
                                </Pressable>
                              </View>
                            </View>
                          </View>
                        )}

                        {!score.visible && (
                          <View className="border border-gray-100 rounded-lg py-6 items-center">
                            <Text className="text-gray-400 text-sm">Scoreboard hidden from viewers.</Text>
                          </View>
                        )}
                      </View>
                    </>
                  )}
                </View>
              )
            })
          )}
        </View>
      )}

    </ScrollView>
  )
}

