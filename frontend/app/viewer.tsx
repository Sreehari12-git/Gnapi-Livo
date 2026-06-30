// import { View, Text, Pressable, TextInput, ScrollView } from 'react-native'
// import { useState } from 'react'
// import { useRouter } from 'expo-router'
// import { Radio, LogIn } from 'lucide-react-native'

// export default function viewer() {
//   const router = useRouter()

//   const [name, setName] = useState('viewer-v2jbnt')
//   const [room, setRoom] = useState('live-switch')

//   const handleJoin = () => {
//     router.push("/liveMatches");
//   }

//   return (
//     <ScrollView
//       className="flex-1 bg-emerald-950"
//       contentContainerStyle={{ paddingBottom: 48 }}
//       showsVerticalScrollIndicator={false}
//     >
//       <View className="px-6 pt-14">
//         <View className="self-start flex-row items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-900/60 border border-yellow-400/40 mb-5">
//           <Radio size={13} color="#facc15" />
//           <Text className="text-yellow-400 font-black text-xs tracking-widest">
//             SPORTS LIVE
//           </Text>
//         </View>

//         <Text className="text-white text-4xl font-black">Match Viewer</Text>
//         <Text className="text-emerald-200/70 text-sm mt-2">
//           Pick a live match and watch with optional commentary.
//         </Text>
//       </View>

//       <View className="px-6 mt-6">
//         <View className="bg-black/20 rounded-3xl p-6 border border-white/10">
//           <View className="flex-row gap-3">
//             <View className="flex-1">
//               <Text className="text-white/80 text-sm font-bold mb-2">Your name</Text>
//               <TextInput
//                 value={name}
//                 onChangeText={setName}
//                 className="bg-emerald-900/50 text-white rounded-xl px-4 py-3 border border-white/10 text-sm"
//                 placeholderTextColor="rgba(255,255,255,0.3)"
//                 placeholder="your-name"
//               />
//             </View>

//             <View className="flex-1">
//               <Text className="text-white/80 text-sm font-bold mb-2">Room</Text>
//               <TextInput
//                 value={room}
//                 onChangeText={setRoom}
//                 className="bg-emerald-900/50 text-white rounded-xl px-4 py-3 border border-white/10 text-sm"
//                 placeholderTextColor="rgba(255,255,255,0.3)"
//                 placeholder="room-name"
//               />
//             </View>
//           </View>
//         </View>

//         <Pressable
//           onPress={handleJoin}
//           className="self-start flex-row items-center gap-2 bg-yellow-400 active:bg-yellow-500 rounded-xl px-6 py-3.5 mt-5"
//         >
//           <LogIn size={16} color="#022c22" />
//           <Text className="text-emerald-950 font-black text-sm">Join the match</Text>
//         </Pressable>
//       </View>
//     </ScrollView>
//   )
// }