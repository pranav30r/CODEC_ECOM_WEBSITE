import { OmnipayGateway } from "./types";
import { StripeGateway } from "./gateways/StripeGateway";
import { ManualGateway } from "./gateways/ManualGateway";

export * from "./types";
export * from "./gateways/StripeGateway";
export * from "./gateways/ManualGateway";

/**
 * Omnipay Factory
 * Directly implements thephpleague/omnipay Factory Pattern
 *
 * Usage:
 * const gateway = Omnipay.create('Stripe');
 * const response = await gateway.purchase({...});
 * if (response.isRedirect()) { response.getRedirectUrl(); }
 */
export class Omnipay {
  private static registeredGateways: Record<string, () => OmnipayGateway> = {
    Stripe: () => new StripeGateway(),
    Manual: () => new ManualGateway(),
  };

  public static create(gatewayName: string): OmnipayGateway {
    const factory = this.registeredGateways[gatewayName];
    if (!factory) {
      throw new Error(`Omnipay: Gateway '${gatewayName}' is not registered.`);
    }
    const gateway = factory();
    gateway.initialize();
    return gateway;
  }

  public static registerGateway(name: string, factory: () => OmnipayGateway): void {
    this.registeredGateways[name] = factory;
  }
}
