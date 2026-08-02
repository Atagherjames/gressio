export interface FlutterwaveCheckoutProps {
  txRef: string;
  amount: number;
  onSuccess: (data: any) => void;
  onCancel: () => void;
  onInitError?: (error: any) => void;
}

