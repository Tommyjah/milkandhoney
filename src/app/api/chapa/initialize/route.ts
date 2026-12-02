import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { amount, email, first_name, last_name, phone_number, tx_ref, branch } = body;

  // Normalize phone to 10-digit format (09xxxxxxxx)
  let normalizedPhone = phone_number.replace(/^\+251/, '0').replace(/[^0-9]/g, '');
  if (normalizedPhone.startsWith('251')) normalizedPhone = '0' + normalizedPhone.substring(3);
  if (normalizedPhone.length === 9) normalizedPhone = '0' + normalizedPhone;

  // If secret key is not set or placeholder, redirect to simulation
  const secretKey = process.env.CHAPA_SECRET_KEY;
  const isChapaConfigured = Boolean(secretKey && !secretKey.match(/(your_|xxxx|placeholder)/i));
  if (!secretKey || !isChapaConfigured) {
    const simUrl = `/checkout/chapa-simulation?tx_ref=${tx_ref}&amount=${amount}&branch=${encodeURIComponent(branch || "")}&name=${encodeURIComponent(first_name + " " + last_name)}&email=${encodeURIComponent(email)}&phone=${encodeURIComponent(phone_number)}`;
    return NextResponse.json({ status: 'success', data: { checkout_url: simUrl } });
  }

  const appUrl =
    process.env.NEXT_PUBLIC_APP_URL && !/localhost|127\.0\.0\.1/.test(process.env.NEXT_PUBLIC_APP_URL)
      ? process.env.NEXT_PUBLIC_APP_URL
      : 'https://milkandhoney-neon.vercel.app';

  try {
    const response = await fetch('https://api.chapa.co/v1/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount,
        currency: 'ETB',
        email,
        first_name,
        last_name,
        phone_number: normalizedPhone,
        tx_ref,
        callback_url: `${appUrl}/api/chapa/verify`,
        return_url: `${appUrl}/order/success?tx_ref=${tx_ref}`,
        customization: {
          title: 'Order Payment',
          description: `Payment for order from ${branch}`,
        },
        meta: {
          branch
        }
      }),
    });

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to initialize payment' }, { status: 500 });
  }
}
