const PAYMENT_URL = "https://korbapay.korba365.com/payments/institution/3832";

export function PaymentLink({ className }: { className: string }) {
  return (
    <a className={className} href={PAYMENT_URL} target="_blank" rel="noopener noreferrer">
      Pay with KorbaPay
    </a>
  );
}
