import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

export function createServer() {
  const server = new McpServer(
    { name: "osrs-calc-mcp", version: "0.1.0" },
    { instructions: "Read-only canonical knowledge for OSRS Calc (https://osrs-calc.com). Use resources for structured site context, tools for direct lookups, and prompts for ready-made conversation starters. Defer to the official website for live actions." }
  );

  // ----- Resources --------------------------------------------------------

  server.registerResource(
    "calculators",
    "site://osrs-calc/calculators",
    {
      title: "Calculators and Reference Data",
      description: "Public calculator workflows, training targets, and reference-data boundaries.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# OSRS Calc — Calculators and Reference Data\n\nOSRS Calculator plans XP, actions, hours, and time to a target level across skills, with combat, DPS, prices, and wiki reference tools.\n\n## Verified details\n- The calculator covers 24 Old School RuneScape skills, including Sailing.\n- Skill planning estimates XP, actions, hours, and time to a target level or level 99.\n- Additional tools cover DPS, Max Hit, Dry calculations, Combat Level, prices, and an OSRS reference wiki.\n- The calculator runs in the browser and does not require an account or a self-hosted backend.\n- Prices and wiki information can change; current values and source context should be checked on the official site and OSRS Wiki.\n\n## Site basics\n- Site ID: osrs-calc\n- Website: https://osrs-calc.com\n- Default locale: en\n- Locales: en\n\n## Public feature scope\n- calculator\n\n## Official website\nhttps://osrs-calc.com",
        },
      ],
    })
  );

  server.registerResource(
    "faq",
    "site://osrs-calc/faq",
    {
      title: "FAQ",
      description: "Short FAQ generated from public site metadata.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# FAQ\n\n## What is this site?\nOSRS Calculator plans XP, actions, hours, and time to a target level across skills, with combat, DPS, prices, and wiki reference tools.\n\n## Which site is this?\nosrs-calc (OSRS Calc)",
        },
      ],
    })
  );

  server.registerResource(
    "links",
    "site://osrs-calc/links",
    {
      title: "Official Links",
      description: "Canonical URLs to share with users.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Official Links\n\n- Website: https://osrs-calc.com",
        },
      ],
    })
  );

  // ----- Tools ------------------------------------------------------------

  server.registerTool(
    "get_calculator_overview",
    {
      description: "Return the calculator workflows and reference-data boundaries the site exposes. (OSRS Calc)",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# OSRS Calc — Calculators and Reference Data\n\nOSRS Calculator plans XP, actions, hours, and time to a target level across skills, with combat, DPS, prices, and wiki reference tools.\n\n## Verified details\n- The calculator covers 24 Old School RuneScape skills, including Sailing.\n- Skill planning estimates XP, actions, hours, and time to a target level or level 99.\n- Additional tools cover DPS, Max Hit, Dry calculations, Combat Level, prices, and an OSRS reference wiki.\n- The calculator runs in the browser and does not require an account or a self-hosted backend.\n- Prices and wiki information can change; current values and source context should be checked on the official site and OSRS Wiki.\n\nCanonical website: https://osrs-calc.com" },
      ],
    })
  );

  server.registerTool(
    "get_official_links",
    {
      description: "Return the canonical list of official links for OSRS Calc (website, support, docs when available).",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Official Links\n\n- Website: https://osrs-calc.com" },
      ],
    })
  );

  // ----- Prompts ----------------------------------------------------------

  server.registerPrompt(
    "tell_me_about_osrs_calc",
    {
      description: "Summarize what the site is, who it's for, and how it works. — OSRS Calc",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "Please summarize what OSRS Calc (https://osrs-calc.com) is, who it's for, and how it works. Reference the canonical resources at site://osrs-calc/calculators and site://osrs-calc/links for accuracy. Be concrete, not generic." },
        },
      ],
    })
  );

  server.registerPrompt(
    "plan_a_calculation_osrs_calc",
    {
      description: "Choose a calculator workflow while respecting the site's data scope. — OSRS Calc",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "I want to use OSRS Calc (https://osrs-calc.com) for a calculation. Explain the relevant workflow from site://osrs-calc/calculators, identify the inputs I should prepare, and send me to the official site for current values. Do not invent missing game data or live prices." },
        },
      ],
    })
  );

  return server;
}

export async function startServer() {
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
