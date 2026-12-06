
import { View, Text } from 'react-native';
import { CreditCard, Wallet } from 'lucide-react-native';
export default function CreditCardInfo() {
 return (
  <View className="flex-row items-center">
   {/* Credit Limit */}
   <View className="flex-1">
    <View className="mb-2 h-11 w-11 items-center justify-center rounded-full bg-[#E5F1FF]">
     <CreditCard size={22} color="#1479E8" />
    </View>
    <Text className="text-[12px] text-[#71809A]">
     Credit Limit
    </Text>
    <Text className="mt-1 text-[18px] font-bold text-[#102653]">
     $8,000.00
    </Text>
   </View>
   <View className="mx-3 h-[65px] w-[1px] bg-[#E3EAF3]" />
   {/* Available Credit */}
   <View className="flex-1">
    <View className="mb-2 h-11 w-11 items-center justify-center rounded-full bg-[#E5F1FF]">
     <Wallet size={22} color="#1479E8" />
    </View>

    <Text className="text-[12px] text-[#71809A]">
     Available Credit
    </Text>

    <Text className="mt-1 text-[18px] font-bold text-[#102653]">
     $3,400.00
    </Text>
   </View>
  </View>
 );
}
