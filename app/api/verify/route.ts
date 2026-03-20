import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json() as { email?: string };

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ isPro: false, error: 'Email required' }, { status: 400 });
    }

    const stripe = getStripe();

    // Search for customers with this email
    const customers = await stripe.customers.list({ email: email.toLowerCase().trim(), limit: 5 });

    if (customers.data.length === 0) {
      return NextResponse.json({ isPro: false });
    }

    // Check each customer for an active subscription
    for (const customer of customers.data) {
      const subscriptions = await stripe.subscriptions.list({
        customer: customer.id,
        status: 'active',
        limit: 1,
      });

      if (subscriptions.data.length > 0) {
        return NextResponse.json({ isPro: true });
      }
    }

    return NextResponse.json({ isPro: false });
  } catch (err) {
    console.error('[verify]', err);
    return NextResponse.json({ isPro: false, error: 'Verification failed' }, { status: 500 });
  }
}
