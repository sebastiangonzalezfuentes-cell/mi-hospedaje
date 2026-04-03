import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    const { nombre, email, telefono, habitacion, checkin, checkout, personas, mensaje } = data;

    // Validación básica
    if (!nombre || !email || !habitacion || !checkin || !checkout) {
      return new Response(JSON.stringify({ error: 'Faltan campos requeridos' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Opción 1: Resend (recomendado)
    // Instala con: npm install resend
    // const { Resend } = await import('resend');
    // const resend = new Resend(import.meta.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'noreply@mihospedaje.cl',
    //   to: import.meta.env.EMAIL_TO,
    //   subject: `Nueva reserva de ${nombre}`,
    //   html: emailHtml(data),
    // });

    // Opción 2: Simular éxito (para desarrollo) — comenta esto y usa Resend arriba
    console.log('Nueva solicitud de reserva:', data);

    const emailBody = `
      NUEVA SOLICITUD DE RESERVA
      --------------------------
      Nombre: ${nombre}
      Email: ${email}
      Teléfono: ${telefono || 'No indicado'}
      Habitación: ${habitacion}
      Check-in: ${checkin}
      Check-out: ${checkout}
      Personas: ${personas}
      Mensaje: ${mensaje || 'Sin mensaje adicional'}
    `;
    console.log(emailBody);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Error en /api/reserva:', err);
    return new Response(JSON.stringify({ error: 'Error interno del servidor' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
