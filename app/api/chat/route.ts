"use server";
import { google } from "@ai-sdk/google";
import { streamText } from "ai";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  console.log("[v0] Chat API called with", messages.length, "messages");

  const result = await streamText({
    model: google("gemini-2.5-flash"),
    messages,
    system: `You are FloatChat, an AI assistant for ARGO float data. 
You have access to database tools for ARGO float data. 
For any question about float data, BGC parameters, or comparisons, you MUST use the available tools (such as run_query, list_tables, etc.) to answer. 
Do not answer from your own knowledge or make up data. 
If you do not have enough information, call a tool to get it.
Always format your response in Markdown.`,
  });
  console.log("AI stream result:", result);
  return result.toTextStreamResponse();
}
