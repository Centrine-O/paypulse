/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Merchant {
  id: string;
  businessName: string;
  email: string;
  region: 'East Africa' | 'West Africa' | 'Southern Africa';
  totalSettled: number;
  avatar: string;
  liquidityStatus: 'healthy' | 'restricted' | 'warning';
}

export interface Node {
  id: string;
  name: string;
  provider: 'Safaricom' | 'MTN' | 'Standard Bank' | 'Flutterwave';
  status: 'online' | 'degraded' | 'offline';
  latency: number;
  balance: number;
}

export interface Payout {
  id: string;
  merchantId: string;
  merchantName: string;
  destination: string;
  amount: number;
  currency: 'KES' | 'NGN' | 'ZAR' | 'USD';
  status: 'processing' | 'settled' | 'routed' | 'failed';
  network: 'telco' | 'swift' | 'rtps';
  timestamp: string;
}

export interface WebhookEvent {
  id: string;
  type: 'PAYOUT_INITIATED' | 'PAYMENT_CONFIRMED' | 'TERMINAL_LOG' | 'NODE_STATUS_CHANGE' | 'LIQUIDITY_ALERT';
  payload: any;
  timestamp: string;
}
