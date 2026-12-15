/**
 * SANSABO Mobile Money contract.
 *
 * Provider implementations must live on the server (for example, in a Supabase
 * Edge Function). This file contains types only: it does not initiate payments
 * and must never contain provider credentials.
 */
export type SansaboMarket = 'CD' | 'CG';

export type MobileMoneyPaymentStatus =
  | 'created'
  | 'pending'
  | 'succeeded'
  | 'failed'
  | 'cancelled'
  | 'expired';

export interface MobileMoneyPaymentRequest {
  subscriptionId: string;
  accountId: string;
  market: SansaboMarket;
  phoneNumber: string;
  operatorCode: string;
  amountMinor: number;
  currency: 'USD';
  idempotencyKey: string;
}

export interface MobileMoneyPaymentSession {
  paymentId: string;
  status: 'created' | 'pending';
  providerReference: string;
  /** Optional provider-hosted checkout/USSD handoff URL. */
  checkoutUrl?: string;
  /** ISO-8601 expiry timestamp. */
  expiresAt: string;
}

export interface MobileMoneyProviderAdapter {
  readonly providerCode: string;
  readonly supportedMarkets: readonly SansaboMarket[];
  createPayment(
    request: MobileMoneyPaymentRequest,
  ): Promise<MobileMoneyPaymentSession>;
  verifyWebhook(
    rawBody: string,
    headers: Record<string, string | undefined>,
  ): Promise<{
    valid: boolean;
    providerReference: string;
    status: Extract<MobileMoneyPaymentStatus, 'succeeded' | 'failed' | 'cancelled' | 'expired'>;
    eventId: string;
  }>;
}

/**
 * Security invariants for every server-side implementation:
 * - Fetch the subscription price from the trusted plan catalogue; never trust
 *   amountMinor sent by the browser.
 * - Verify webhook signatures against the unmodified raw request body.
 * - Process each provider event once (eventId uniqueness / idempotency).
 * - Activate or extend a subscription only after a verified success event.
 * - Never expose API keys, webhook secrets, or service-role credentials.
 * - Never log full phone numbers or payment credentials.
 */
