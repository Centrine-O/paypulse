/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Merchant, Node, Payout } from './types';

export const MOCK_MERCHANTS: Merchant[] = [
  { 
    id: 'm-1', 
    businessName: 'Nairobi Retailers Ltd', 
    email: 'ops@nairobi-retail.com', 
    region: 'East Africa', 
    totalSettled: 450200, 
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces',
    liquidityStatus: 'healthy'
  },
  { 
    id: 'm-2', 
    businessName: 'Lagos FinSolutions', 
    email: 'settle@lagos-fin.ng', 
    region: 'West Africa', 
    totalSettled: 1250000, 
    avatar: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=100&h=100&fit=crop&crop=faces',
    liquidityStatus: 'healthy'
  },
  { 
    id: 'm-3', 
    businessName: 'Cape Town Logistics', 
    email: 'payouts@ct-logistics.za', 
    region: 'Southern Africa', 
    totalSettled: 890000, 
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=faces',
    liquidityStatus: 'warning'
  },
];

export const MOCK_NODES: Node[] = [
  { id: 'node-1', name: 'KE-RELAY-01', provider: 'Safaricom', status: 'online', latency: 12, balance: 4500000 },
  { id: 'node-2', name: 'NG-RELY-04', provider: 'Flutterwave', status: 'online', latency: 24, balance: 8200000 },
  { id: 'node-3', name: 'ZA-GATE-02', provider: 'Standard Bank', status: 'degraded', latency: 450, balance: 1200000 },
  { id: 'node-4', name: 'GH-HUB-01', provider: 'MTN', status: 'online', latency: 18, balance: 3400000 },
];

export const MOCK_PAYOUTS: Payout[] = [
  { 
    id: 'P-99120', 
    merchantId: 'm-1', 
    merchantName: 'Nairobi Retailers Ltd', 
    destination: '+254711...888', 
    amount: 12500, 
    currency: 'KES', 
    status: 'settled', 
    network: 'telco', 
    timestamp: new Date().toISOString() 
  },
  { 
    id: 'P-99121', 
    merchantId: 'm-2', 
    merchantName: 'Lagos FinSolutions', 
    destination: '0012998831', 
    amount: 450000, 
    currency: 'NGN', 
    status: 'processing', 
    network: 'rtps', 
    timestamp: new Date().toISOString() 
  },
];

