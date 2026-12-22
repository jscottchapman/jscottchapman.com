import source from '../../examples/overdue-invoices.mjs?raw';

export function GET() {
  return new Response(source, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
