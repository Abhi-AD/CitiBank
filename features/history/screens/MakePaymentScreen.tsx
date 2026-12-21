
import React, { useState } from 'react';
import {
 View,
 Text,
 TextInput,
 Pressable,
 Alert,
} from 'react-native';
import {
 ArrowLeft,
 ChevronDown,
 Wallet,
} from 'lucide-react-native';

interface MakePaymentScreenProps {
 onBack: () => void;
}

const COLORS = {
 background: '#F5F8FC',
 primary: '#102F60',
 blue: '#1479E8',
 text: '#405574',
 placeholder: '#94A3B8',
 border: '#E5EAF2',
 white: '#FFFFFF',
};

const PAYMENT_METHODS = ['Wallet', 'Bank Account'];

export default function MakePaymentScreen({
 onBack,
}: MakePaymentScreenProps) {
 const [recipient, setRecipient] = useState('');
 const [amount, setAmount] = useState('');
 const [note, setNote] = useState('');
 const [method, setMethod] = useState('Wallet');

 const handleRecipientSelect = () => {
  // TODO: Open recipient selection screen/modal
 };

 const handleMethodChange = () => {
  const currentIndex = PAYMENT_METHODS.indexOf(method);
  const nextIndex = (currentIndex + 1) % PAYMENT_METHODS.length;

  setMethod(PAYMENT_METHODS[nextIndex]);
 };

 const handleContinue = () => {
  const numericAmount = Number(amount);

  if (!recipient) {
   Alert.alert('Missing Recipient', 'Please select a recipient.');
   return;
  }

  if (!amount.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0) {
   Alert.alert('Invalid Amount', 'Please enter a valid payment amount.');
   return;
  }

  const paymentData = {
   recipient,
   amount: numericAmount,
   note: note.trim(),
   method,
  };

  console.log('Payment Details:', paymentData);

  // TODO: Navigate to payment confirmation screen
 };

 const inputLabel = 'mb-3 text-[13px] font-semibold text-[#405574]';
 const inputContainer =
  'rounded-xl border border-[#E5EAF2] px-4 py-4';

 return (
  <View className="flex-1 bg-[#F5F8FC]">

   {/* Header */}
   <View className="flex-row items-center px-5 py-5">
    <Pressable onPress={onBack} hitSlop={10}>
     <ArrowLeft size={23} color={COLORS.primary} />
    </Pressable>

    <Text className="ml-4 text-xl font-bold text-[#102F60]">
     Make a Payment
    </Text>
   </View>

   {/* Payment Form */}
   <View className="mx-5 mt-3 rounded-2xl bg-white p-5">

    {/* Recipient */}
    <Text className={inputLabel}>To</Text>

    <Pressable
     onPress={handleRecipientSelect}
     className={`mb-6 flex-row items-center justify-between ${inputContainer}`}
    >
     <Text
      className={
       recipient
        ? 'text-[#102F60]'
        : 'text-[#94A3B8]'
      }
     >
      {recipient || 'Select Person'}
     </Text>

     <ChevronDown size={19} color={COLORS.placeholder} />
    </Pressable>

    {/* Amount */}
    <Text className={inputLabel}>Amount</Text>

    <View
     className={`mb-6 flex-row items-center ${inputContainer}`}
    >
     <Text className="mr-2 text-[17px] font-bold text-[#102F60]">
      $
     </Text>

     <TextInput
      value={amount}
      onChangeText={setAmount}
      placeholder="0.00"
      placeholderTextColor={COLORS.placeholder}
      keyboardType="decimal-pad"
      className="flex-1 p-0 text-base text-[#102F60]"
     />
    </View>

    {/* Note */}
    <Text className={inputLabel}>Note</Text>

    <TextInput
     value={note}
     onChangeText={setNote}
     placeholder="What's this payment for?"
     placeholderTextColor={COLORS.placeholder}
     multiline
     numberOfLines={3}
     textAlignVertical="top"
     className={`mb-6 min-h-14 text-[13px] text-[#102F60] ${inputContainer}`}
    />

    {/* Payment Method */}
    <Text className={inputLabel}>Payment Method</Text>

    <Pressable
     onPress={handleMethodChange}
     className={`mb-8 flex-row items-center justify-between ${inputContainer}`}
    >
     <View className="flex-row items-center">
      <Wallet size={20} color={COLORS.blue} />

      <Text className="ml-3 text-[13px] font-medium text-[#102F60]">
       {method}
      </Text>
     </View>

     <ChevronDown size={19} color={COLORS.placeholder} />
    </Pressable>

    {/* Continue Button */}
    <Pressable
     onPress={handleContinue}
     className="items-center rounded-xl bg-[#1479E8] py-4"
    >
     <Text className="text-[15px] font-bold text-white">
      Continue
     </Text>
    </Pressable>

   </View>
  </View>
 );
}
