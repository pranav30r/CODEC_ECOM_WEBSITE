/**
 * Omnipay-standardized Gateway Types
 * Modeled after thephpleague/omnipay-common
 */

export interface OmnipayItem {
  name: string;
  price: number;
  quantity: number;
  description?: string;
}

export interface OmnipayPurchaseRequest {
  amount: number;
  currency: string;
  transactionId?: string;
  description?: string;
  returnUrl?: string;
  cancelUrl?: string;
  customerEmail?: string;
  customerName?: string;
  shippingAddress?: string;
  items?: OmnipayItem[];
  parameters?: Record<string, any>;
}

export interface OmnipayResponse {
  isSuccessful: () => boolean;
  isRedirect: () => boolean;
  getRedirectUrl: () => string | null;
  getTransactionReference: () => string;
  getMessage: () => string;
  getData: () => any;
}

export interface OmnipayGateway {
  getName: () => string;
  getDefaultParameters: () => Record<string, any>;
  initialize: (parameters?: Record<string, any>) => void;
  purchase: (parameters: OmnipayPurchaseRequest) => Promise<OmnipayResponse>;
  completePurchase?: (parameters: Record<string, any>) => Promise<OmnipayResponse>;
}
