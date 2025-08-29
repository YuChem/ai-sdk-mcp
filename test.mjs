//import { experimental_createMCPClient } from 'ai';
import { anthropic } from '@ai-sdk/anthropic';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { DummyAuthProvider } from './simple-auth-provider.js';
import { generateText, stepCountIs, tool } from 'ai';

const MCP_SERVER = "https://irisdev.symphonyindai.com/forge-mcp/";
const ACCESS_TOKEN = "eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJ4M093LTNuTWRIZkkybkdGRlBDVWdybWRqOTBobVU1bHZka0pWcTY5ajB3In0.eyJleHAiOjE3NTY0Mjk0NTcsImlhdCI6MTc1NjQyMjI1NywianRpIjoib25ydHJvOmZlNjVkZmEyLTI4ZmYtZjljZS1kMWEzLWVlYWM3ZmI5MTliNiIsImlzcyI6Imh0dHBzOi8va2V5Y2xvYWstZGV2LnN5bXBob255aW5kYWkuY29tL3JlYWxtcy90ZXN0aW5nLWRldiIsImF1ZCI6ImFjY291bnQiLCJzdWIiOiJlZTk5NjUxYi1lMWYzLTRmMjMtOTE4OS1hYzk2ODcyMWE3MzIiLCJ0eXAiOiJCZWFyZXIiLCJhenAiOiJ0ZXN0aW5nLWRldi1hcG0iLCJzaWQiOiIwYjA3NzZjYS1lZDAyLTQ3MjItYmVmOC1iNzE3YjU4YmM2NDMiLCJhY3IiOiIxIiwiYWxsb3dlZC1vcmlnaW5zIjpbImh0dHBzOi8vdGVzdGluZy1kZXYuc3ltcGhvbnlpbmRhaS5jb20iLCJ0ZXN0aW5nLWRldi5zeW1waG9ueWluZGFpLmNvbSJdLCJyZWFsbV9hY2Nlc3MiOnsicm9sZXMiOlsib2ZmbGluZV9hY2Nlc3MiLCJURU5BTlQtQURNSU4iLCJ1bWFfYXV0aG9yaXphdGlvbiIsImRlZmF1bHQtcm9sZXMtdGVzdGluZy1kZXYiXX0sInJlc291cmNlX2FjY2VzcyI6eyJhY2NvdW50Ijp7InJvbGVzIjpbIm1hbmFnZS1hY2NvdW50IiwibWFuYWdlLWFjY291bnQtbGlua3MiLCJ2aWV3LXByb2ZpbGUiXX19LCJzY29wZSI6ImZvcmdlX2FwcF9kZXBsb3kgdmlzaW9uX2FpIGRhc2hib2FyZF9idWlsZGluZyBhc3NldF9tb2RlbGxpbmcgZGF0YV9tYW5hZ2VtZW50IGZvcmdlX2FwcF9jcmVhdGUgY29waWxvdCBhbGVydHNfbWFuYWdlbWVudCBwaWRfaW5nZXN0aW9uIHN5c3RlbV9hZG1pbmlzdHJhdGlvbiBlbWFpbCBkYXRhX2luc2lnaHRzIHByb2ZpbGUgbWxfc3R1ZGlvIGRhdGFfZXhwbG9yYXRpb24gZm9yZ2VfYXBwX3ZpZXciLCJlbWFpbF92ZXJpZmllZCI6ZmFsc2UsIm5hbWUiOiJZdXJpIENoZW1vbG9zb3YiLCJwcmVmZXJyZWRfdXNlcm5hbWUiOiJ5dXJpLmNoZW1vbG9zb3YiLCJnaXZlbl9uYW1lIjoiWXVyaSIsImZhbWlseV9uYW1lIjoiQ2hlbW9sb3NvdiIsImVtYWlsIjoieXVyaS5jaGVtb2xvc292QHN5bXBob255YWkuY29tIn0.J6QwavJ0CdxMmrDJ7DwO1oOK-EAQoCBMiu4LyHnSZo9CZEfwd2HWg926VhDG3NTYqQ0iaPy0F-EoSopaPU5W_StvDIS0imPu96Jmr5XMVI0WEVd61cYgLpnfdrY25tKEvTncRTHJ1mZQaKdlzPYZeEy_vcP7mLMhGToFE-ejYcli7-keNHeScF4tEK_XrZjanOFZXkdYlt-mExQbTQ8lj8LQ24feevWi6fCffpb30R9he9SuFu1XqWC3hzKqdV5ePa8cAB2z52p3mfdnPbZJPaf4Xpve75NL4JaVpX3tCUqlQPCdUNQHsffEak-5L0gQxxsSWk6yUTEnDHcghw6NXw";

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