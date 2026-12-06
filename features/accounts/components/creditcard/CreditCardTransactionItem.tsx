
import { View, Text } from 'react-native';

type Props = {
 item: {
  id: string;
  title: string;
  date: string;
  amount: string;
  icon: React.ElementType;
  bg: string;
  color: string;
 };
 isLast: boolean;
};

export default function CreditCardTransactionItem({
 item,
 isLast,
}: Props) {
 const Icon = item.icon;

 return (
  <View
   className={`flex-row items-center py-4 ${!isLast ? 'border-b border-[#EDF1F6]' : ''
    }`}
  >
   <View
    className="mr-3 h-12 w-12 items-center justify-center rounded-full"
    style={{ backgroundColor: item.bg }}
   >
    <Icon size={22} color={item.color} />
   </View>

   <View className="flex-1">
    <Text className="text-[15px] font-semibold text-[#172B50]">
     {item.title}
    </Text>

    <Text className="mt-1 text-[12px] text-[#8290A8]">
     {item.date}
    </Text>
   </View>

   <Text className="text-[15px] font-bold text-[#172B50]">
    {item.amount}
   </Text>
  </View>
 );
}
