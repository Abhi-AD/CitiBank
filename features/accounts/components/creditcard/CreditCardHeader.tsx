
import { View, Text, Pressable } from 'react-native';
import { ArrowLeft, Bell } from 'lucide-react-native';
import Button from 'components/ui/Button';

export default function CreditCardHeader({ onBack }: {
 onBack?: () => void;
}) {
 return (
  <View className="mb-7 flex-row items-center justify-between">
   <Pressable
    onPress={onBack}
    className="h-11 w-11 items-center justify-center rounded-full bg-white/10"
   >
    <ArrowLeft size={23} color="white" />
   </Pressable>

   <Text className="text-[21px] font-bold text-white">
    Credit Card
   </Text>

   <Button
    icon={Bell}
    iconSize={21}
    iconColor="white"
    className="h-10 w-10 items-center justify-center rounded-full bg-white/15"
    containerClassName="items-center justify-center"
    onPress={() => console.log('Notification pressed')}
   />
  </View>
 );
}
