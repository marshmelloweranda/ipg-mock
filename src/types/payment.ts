export interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  description: string;
  enabled: boolean;
}

export interface Transaction {
  id: string;
  amount: number;
  currency: string;
  merchantName: string;
  merchantId: string;
  orderId: string;
  timestamp: string;
  status: 'pending' | 'processing' | 'success' | 'failed';
}

export interface CreditCardForm {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
}
export interface QRForm {
  merchant:string
}

export interface PaymentRequest {
  amount: number;
  currency: string;
  merchantName: string;
  merchantId: string;
  orderId: string;
  returnUrl: string;
  cancelUrl: string;
}