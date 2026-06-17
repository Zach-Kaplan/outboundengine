// Fly (and later, our own monitoring) calls this to confirm the app is alive.
export async function GET() {
  return Response.json({ status: 'ok' });
}
