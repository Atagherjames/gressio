import COLORS from '@/constants/colors';
import { useAuthStore } from '@/store/auth';
import { FlutterwaveCheckoutProps } from '@/types/payment';
import { PayWithFlutterwave } from 'flutterwave-react-native';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
const AutoTriggerButton = ({ onPress, disabled }: any) => {
  useEffect(() => {
    if (onPress && !disabled) {
      const timer = setTimeout(() => onPress(), 300);
      return () => clearTimeout(timer);
    }
  }, [onPress, disabled]);

  return <View />;
};

export default function FlutterwaveCheckout({
  txRef,
  amount,
  onSuccess,
  onCancel,
  onInitError,
}: FlutterwaveCheckoutProps) {
  const { user } = useAuthStore();
  const publicKey = process.env.EXPO_PUBLIC_FLW_PUBLIC_KEY || '';
  const [isInitializing, setIsInitializing] = useState(true);

  if (!user) {
    return <Spinner visible={true} color={COLORS.primary} />;
  }

  return (
    <>
      <Spinner visible={isInitializing} color={COLORS.primary} />
      <PayWithFlutterwave
        onRedirect={(data) => {
          if (data.status === 'successful') {
            onSuccess(data);
          } else {
            onCancel();
          }
        }}
        onWillInitialize={() => { setIsInitializing(true); }}
        onDidInitialize={() => { setIsInitializing(false); }}
        onInitializeError={(error) => {
          setIsInitializing(false);
          if (onInitError) onInitError(error);
        }}
        onAbort={() => onCancel()}
        options={{
          tx_ref: txRef,
          authorization: publicKey,
          customer: {
            email: user.identifier || 'user@example.com',
            name: user.username || 'User',
            phonenumber: user.phoneNumber || '',
          },
          amount: amount,
          currency: 'NGN',
          payment_options: 'card,ussd,banktransfer,opay',
        }}
        customButton={(props) => <AutoTriggerButton {...props} />}
      />
    </>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.black,
  },
});
