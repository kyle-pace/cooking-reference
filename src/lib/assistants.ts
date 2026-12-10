// Where the MCP server lives (src/pages/mcp.ts), the page about it, and the link that opens
// Claude's "add connector" dialog with the name and address filled in. One place, so a move is
// one change here. Same link as Recipe Aha's and Grocery Deals' Add to Claude buttons; Claude
// doesn't document it, so the page also shows the address and the written steps.
export const NAME = 'Cooking Reference';
export const MCP_ROUTE = '/mcp';
export const MCP_ADDRESS = 'https://cookreference.com/mcp';
/** Hosts the server answers on: the live address, and localhost for `npm run preview`. */
export const MCP_HOSTS = ['cookreference.com', 'www.cookreference.com', 'localhost', '127.0.0.1'];
/** Where a browser that opens the address is sent: the About page's section on it. */
export const MCP_PAGE = '/about/#assistants';
export const ADD_TO_CLAUDE = `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=${encodeURIComponent(NAME).replace(/%20/g, '+')}&connectorUrl=${encodeURIComponent(MCP_ADDRESS)}`;
