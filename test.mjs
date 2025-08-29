//import { experimental_createMCPClient } from 'ai';
import { anthropic } from '@ai-sdk/anthropic';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { DummyAuthProvider } from './simple-auth-provider.js';
import { generateText, stepCountIs, tool } from 'ai';

const MCP_SERVER = "https://irisdev.symphonyindai.com/forge-mcp/";
const ACCESS_TOKEN = "...";

let main = async () => {

  const get_token = () => {
    return {
      access_token: ACCESS_TOKEN,
      token_type: 'Bearer',
//    expires_in: 3600
    };
  }

  // initiate dummy provider with token callback
  const authProvider = new DummyAuthProvider(get_token);

  const transport = new StreamableHTTPClientTransport(
    new URL(MCP_SERVER),
    {
      authProvider
    }
  );

  const client = new Client({
      name: 'test-client',
      version: '1.0.0',
  });

  await client.connect(transport);

  const toolSet = await client.listTools();

  console.log("MCP TOOLS:");
  toolSet.tools.forEach( tool => {
    console.log(`${tool.name}\n---\n${tool.description}\n`)
  })

  const response = await generateText({
    model: anthropic('claude-sonnet-4-20250514'),
    tools: await client.tools,
    stopWhen: stepCountIs(5),
    messages: [
      {
        role: 'user',
        content: [{ type: 'text', text: 'Use relevant endpoints to list APIs required to List business groups'}],
      },
    ],
  });

  console.log(response.text);

  client.close();
} 

await main();
