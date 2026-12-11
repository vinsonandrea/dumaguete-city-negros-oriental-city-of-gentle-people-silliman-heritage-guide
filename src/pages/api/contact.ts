import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { RESEND_API_KEY, CONTACT_TO_EMAIL } from 'astro:env/server';

export const prerender = false;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const POST: APIRoute = async ({ request, redirect }) => {
  const formData = await request.formData();

  if (formData.get('website')) {
    return redirect('/thanks', 303);
  }

  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const topic = String(formData.get('topic') ?? '').trim();
  const message = String(formData.get('message') ?? '').trim();

  if (
    !name ||
    name.length > 100 ||
    !emailPattern.test(email) ||
    !message ||
    message.length < 20 ||
    message.length > 2000
  ) {
    return redirect('/error', 303);
  }

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    console.error('Missing RESEND_API_KEY or CONTACT_TO_EMAIL');
    return redirect('/error', 303);
  }

  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: 'Dumaguete Heritage Guide <onboarding@resend.dev>',
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `Dumaguete visitor inquiry: ${topic || 'General visitor information'}`,
      text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic || 'General visitor information'}\n\n${message}`,
    });

    if (error) {
      console.error('Resend failed to send visitor inquiry', error);
      return redirect('/error', 303);
    }
  } catch (error) {
    console.error('Unexpected error while sending visitor inquiry', error);
    return redirect('/error', 303);
  }

  return redirect('/thanks', 303);
};
