import { OmnipayGateway, OmnipayPurchaseRequest, OmnipayResponse } from "../types";

export class ManualGateway implements OmnipayGateway {
  getName(): string {
    return "Manual";
  }

  getDefaultParameters(): Record<string, any> {
    return {
      currency: "INR",
    };
  }

  initialize(): void {}

  async purchase(parameters: OmnipayPurchaseRequest): Promise<OmnipayResponse> {
    const txnId = `OMNI_${Date.now()}_${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

    return {
      isSuccessful: () => true,
      isRedirect: () => false,
      getRedirectUrl: () => null,
      getTransactionReference: () => txnId,
      getMessage: () => "Manual / Direct payment captured successfully via Omnipay",
      getData: () => ({
        transactionId: txnId,
        amount: parameters.amount,
        currency: parameters.currency || "INR",
      }),
    };
  }
}
