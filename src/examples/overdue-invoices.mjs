// Fictional invoices, fixed as of April 15, 2026. Amounts are in US cents.
// For this example, an unpaid invoice is overdue the day after its due date.
const asOf = '2026-04-15';
const invoices = [
  { account: 'studio', id: 'A-103', due: '2026-04-03', paid: false, cents: 24000 },
  { account: 'studio', id: 'A-104', due: '2026-04-15', paid: false, cents: 24000 },
  { account: 'studio', id: 'A-105', due: '2026-04-01', paid: true, cents: 9500 },
  { account: 'shop',   id: 'B-201', due: '2026-04-20', paid: false, cents: 8000 },
];

export const examples = [
  { name: 'Studio billing', account: 'studio', billing: true },
  { name: 'Shop billing', account: 'shop', billing: true },
  { name: 'Studio editor', account: 'studio', billing: false },
];

export function overdue(viewer) {
  if (!viewer?.account || viewer.billing !== true) {
    return { status: 'denied', message: 'Billing access required. No invoice details returned.' };
  }
  const items = invoices
    .filter(i => i.account === viewer.account && !i.paid && i.due < asOf)
    .map(({ id, due, cents }) => ({ id, due, cents }));
  return { status: 'ok', asOf, currency: 'USD', items };
}

// For an MCP TypeScript SDK v1 McpServer, call registerInvoiceTool(server, getViewer).
// getViewer must resolve identity and permissions from the authenticated server
// session on every call. The AI cannot select a viewer or supply an account ID.
// This example contains no authentication, real invoices or transport.
export function registerInvoiceTool(server, getViewer) {
  server.registerTool('list_overdue_invoices', {
    title: 'List overdue invoices',
    description: 'Find overdue invoices for the current account in the April 15 demo.',
    inputSchema: {},
    annotations: { readOnlyHint: true, openWorldHint: false },
  }, async () => {
    const result = overdue(await getViewer());
    return {
      isError: result.status === 'denied',
      content: [{ type: 'text', text: JSON.stringify(result) }],
      structuredContent: result,
    };
  });
}
