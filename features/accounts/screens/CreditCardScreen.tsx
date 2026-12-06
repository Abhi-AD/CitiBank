import { View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CreditCardHeader from '../components/creditcard/CreditCardHeader';
import CreditCardDisplay from '../components/creditcard/CreditCardDisplay';
import CreditCardBalance from '../components/creditcard/CreditCardBalance';
import CreditCardInfo from '../components/creditcard/CreditCardInfo';
import CreditCardTransactions from '../components/creditcard/CreditCardTransactions';

export default function CreditCardScreen({ onBack }: { onBack?: () => void }) {
 return (
  <SafeAreaView className="flex-1 bg-[#07529B]">
   <ScrollView
    showsVerticalScrollIndicator={false}
   >
    {/* Header & Card */}
    <View className="px-5 pt-4">
     <CreditCardHeader onBack={onBack} />
     <CreditCardDisplay />
    </View>

    {/* Details Section */}
    <View className="mt-7 rounded-t-[32px] bg-[#F8FAFE] px-5 pb-8 pt-7">
     <CreditCardBalance />
     <View className="my-6 h-[1px] bg-[#E3EAF3]" />
     <CreditCardInfo />
     <View className="my-6 h-[1px] bg-[#E3EAF3]" />
     <CreditCardTransactions />
    </View>
   </ScrollView>
  </SafeAreaView>
 );
}
