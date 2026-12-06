
import { View, Text, Pressable } from 'react-native';
import { Clock3, ArrowRight } from 'lucide-react-native';

import { creditcardtransactions } from 'constants/creditcardTransaction';
import CreditCardTransactionItem from './CreditCardTransactionItem';

export default function CreditCardTransactions() {
 return (
  <View>
   <View className="mb-4 flex-row items-center justify-between">
    <View className="flex-row items-center gap-2">
     <Clock3 size={22} color="#07529B" />

     <Text className="text-[17px] font-bold text-[#102653]">
      Transaction details
     </Text>
    </View>

    <Pressable className="flex-row items-center gap-1">
     <Text className="text-[13px] font-semibold text-[#1479E8]">
      See all
     </Text>
     <ArrowRight size={15} color="#1479E8" />
    </Pressable>
   </View>

   <View className="rounded-2xl bg-white px-3">
    {creditcardtransactions.map((item, index) => (
     <CreditCardTransactionItem
      key={item.id}
      item={item}
      isLast={index === creditcardtransactions.length - 1}
     />
    ))}
   </View>
  </View>
 );
}
