
import { View, Text } from 'react-native';
import { Wifi } from 'lucide-react-native';

export default function CreditCardDisplay() {
 return (
  <View className="overflow-hidden rounded-[24px] border border-blue-400 bg-[#073D99] p-6">
   <View className="absolute -right-12 -top-16 h-64 w-64 rounded-full bg-[#1479E8]/40" />
   <View className="absolute -bottom-32 right-5 h-64 w-64 rounded-full bg-[#001F65]/70" />
   <View className="relative">
    <View className="mb-7 flex-row items-center justify-between">
     <Wifi size={29} color="white" />
     <Text className="text-[23px] font-bold italic text-white">
      CitiBank
     </Text>
    </View>
    <Text className="mb-6 text-[25px] font-semibold tracking-[3px] text-white">
     **** 4827
    </Text>
    <View className="flex-row items-end justify-between">
     <View>
      <Text className="text-[11px] text-blue-200">
       VALID THRU
      </Text>
      <Text className="mt-1 text-[16px] font-semibold text-white">
       12/29
      </Text>
      <Text className="mt-3 text-[15px] font-medium text-white">
       Abhishek Dangi
      </Text>
     </View>
     <Text className="text-[27px] font-black italic text-white">
      VISA
     </Text>
    </View>
   </View>
  </View>
 );
}
