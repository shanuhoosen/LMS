"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import { Lock, Tag, X } from "lucide-react";
import { Button, Input, Label, FormError } from "@/components/ui";
import { formatZar } from "@/config/site";
import { computeQuote } from "@/lib/commerce/quote";
import { previewCouponAction, startCheckoutAction, type CheckoutState } from "@/app/(commerce)/checkout/actions";

export type CheckoutFormProps = {
  product: "course" | "all-access" | "team";
  courseSlug?: string;
  orgId?: string;
  orgName?: string;
  title: string;
  description: string;
  unitPriceCents: number;
  seats?: number;
  minSeats?: number;
  maxSeats?: number;
  providerLabel: string;
};

export function CheckoutForm(props: CheckoutFormProps) {
  const isTeam = props.product === "team";
  const [seats, setSeats] = useState<number>(props.seats ?? props.minSeats ?? 1);
  const [seatsText, setSeatsText] = useState<string>(String(props.seats ?? props.minSeats ?? 1));
  const [orgName, setOrgName] = useState("");
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<{ code: string; percentOff: number } | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [checking, startChecking] = useTransition();
  const [state, formAction, paying] = useActionState<CheckoutState, FormData>(startCheckoutAction, null);
  const providerForm = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.form) providerForm.current?.submit();
  }, [state]);

  const min = props.minSeats ?? 1;
  const max = props.maxSeats ?? 1;
  const seatsValid = !isTeam || (seats >= min && seats <= max);
  const quote = computeQuote(props.unitPriceCents, isTeam ? seats : 1, coupon?.percentOff ?? 0);

  function onSeats(v: string) {
    setSeatsText(v);
    const n = Number.parseInt(v, 10);
    if (Number.isFinite(n)) setSeats(n);
  }

  function applyCoupon() {
    setCouponError(null);
    startChecking(async () => {
      const res = await previewCouponAction(couponInput);
      if (res.ok) {
        setCoupon({ code: res.code, percentOff: res.percentOff });
        setCouponInput("");
      } else setCouponError(res.error);
    });
  }

  const busy = paying || !!state?.form;

  return (
    <div className="space-y-6">
      <form action={formAction} className="space-y-6">
        <input type="hidden" name="product" value={props.product} />
        {props.courseSlug && <input type="hidden" name="course" value={props.courseSlug} />}
        {props.orgId && <input type="hidden" name="org" value={props.orgId} />}
        {coupon && <input type="hidden" name="coupon" value={coupon.code} />}

        <div>
          <h2 className="text-lg font-semibold text-ink-950">{props.title}</h2>
          <p className="mt-1 text-sm text-ink-600">{props.description}</p>
        </div>

        {isTeam && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="orgName">Organisation name</Label>
              {props.orgId ? (
                <p id="orgName" className="rounded-lg border border-ink-100 bg-ink-50 px-3 py-2.5 text-sm text-ink-800">{props.orgName}</p>
              ) : (
                <Input id="orgName" name="orgName" required minLength={2} maxLength={80} autoComplete="organization" placeholder="e.g. Ubuntu Logistics" value={orgName} onChange={(e) => setOrgName(e.target.value)} />
              )}
            </div>
            <div>
              <Label htmlFor="seats">Seats</Label>
              <Input id="seats" name="seats" type="number" inputMode="numeric" min={min} max={max} step={1} required value={seatsText} onChange={(e) => onSeats(e.target.value)} aria-describedby="seats-help" />
              <p id="seats-help" className={`mt-1 text-xs ${seatsValid ? "text-ink-500" : "text-red-600"}`}>
                {min}–{max} seats, {formatZar(props.unitPriceCents)} per seat.
              </p>
            </div>
          </div>
        )}

        <div className="rounded-xl border border-ink-100 bg-ink-50/50 p-4">
          {coupon ? (
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="inline-flex items-center gap-2 font-medium text-teal-700"><Tag className="h-4 w-4" aria-hidden /> {coupon.code}: {coupon.percentOff}% off applied</span>
              <button type="button" onClick={() => setCoupon(null)} className="inline-flex items-center gap-1 rounded px-2 py-1 text-ink-500 hover:bg-ink-100 hover:text-ink-800">
                <X className="h-3.5 w-3.5" aria-hidden /> Remove
              </button>
            </div>
          ) : (
            <div>
              <Label htmlFor="coupon-code">Coupon code</Label>
              <div className="flex gap-2">
                <Input id="coupon-code" value={couponInput} onChange={(e) => setCouponInput(e.target.value.toUpperCase())} placeholder="e.g. LAUNCH20" autoComplete="off"
                  onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); if (couponInput.trim()) applyCoupon(); } }} />
                <Button type="button" variant="secondary" onClick={applyCoupon} disabled={checking || !couponInput.trim()}>{checking ? "Checking…" : "Apply"}</Button>
              </div>
              {couponError && <p role="alert" className="mt-1.5 text-xs text-red-600">{couponError}</p>}
            </div>
          )}
        </div>

        <dl className="space-y-2 text-sm">
          <div className="flex justify-between"><dt className="text-ink-600">{isTeam ? `${quote.quantity} seats × ${formatZar(props.unitPriceCents)}` : "Price"}</dt><dd className="font-medium">{formatZar(quote.subtotalCents)}</dd></div>
          {quote.discountCents > 0 && (
            <div className="flex justify-between text-teal-700"><dt>Discount ({quote.percentOff}%)</dt><dd>−{formatZar(quote.discountCents)}</dd></div>
          )}
          <div className="flex items-baseline justify-between border-t border-ink-100 pt-3"><dt className="font-semibold text-ink-950">Total (ZAR)</dt><dd className="text-2xl font-bold text-ink-950" aria-live="polite">{formatZar(quote.totalCents)}</dd></div>
        </dl>

        <FormError>{state?.error}</FormError>

        <Button type="submit" size="lg" className="w-full" disabled={busy || !seatsValid}>
          <Lock className="h-4 w-4" aria-hidden />
          {busy ? "Redirecting to secure payment…" : quote.totalCents === 0 ? "Complete order" : `Pay ${formatZar(quote.totalCents)} securely`}
        </Button>
      </form>

      {state?.form && (
        <form ref={providerForm} method="POST" action={state.form.action} className="text-center text-sm text-ink-600">
          {state.form.fields.map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
          <p>Taking you to {props.providerLabel}… <button type="submit" className="font-semibold text-brand-700 underline">Continue</button> if nothing happens.</p>
        </form>
      )}
    </div>
  );
}
