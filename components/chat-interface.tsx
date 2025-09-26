/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import type React from "react";
import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Bot, User, Waves, X } from "lucide-react";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";

// Recharts imports
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ScatterChart,
  Scatter,
} from "recharts";

interface ArgoFloat {
  id: string;
  lat: number;
  lng: number;
  platform: string;
  date: string;
  cycle: number;
}

interface ChatInterfaceProps {
  selectedFloat?: ArgoFloat | null;
}

interface ToolCall {
  name: string;
  input: string;
  output: string;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  response?: string;
  data?: any;
  visualization?: string;
  reasons?: string;
  tools_called?: ToolCall[];
}

export function ChatInterface({ selectedFloat }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [contextMessage, setContextMessage] = useState<string>("");

  useEffect(() => {
    if (selectedFloat) {
      setContextMessage(
        `Selected ARGO Float: Platform ${
          selectedFloat.platform
        } at ${selectedFloat.lat.toFixed(2)}, ${selectedFloat.lng.toFixed(
          2
        )} (Cycle ${selectedFloat.cycle}, Date: ${selectedFloat.date})`
      );
    } else {
      setContextMessage("");
    }
  }, [selectedFloat]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input || input.trim().length === 0) {
      return;
    }

    let query = input;
    if (selectedFloat) {
      query = `Context: Selected ARGO Float: Platform ${
        selectedFloat.platform
      } at ${selectedFloat.lat.toFixed(2)}, ${selectedFloat.lng.toFixed(
        2
      )} (Cycle ${selectedFloat.cycle}, Date: ${
        selectedFloat.date
      })\n\nUser question: ${input}`;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("http://10.20.2.186:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.response || "",
        response: data.response,
        data: data.data,
        visualization: data.visualization,
        reasons: data.reasons,
        tools_called: data.tools_called,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Sorry, I encountered an error. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  // Render Recharts visualization based on the name
  function renderRecharts(visualization?: string, data?: any) {
    if (!visualization || !Array.isArray(data) || data.length === 0)
      return null;

    // If data is just an array of numbers, convert to [{x: 1, y: value}, ...]
    let chartData: { x: number; y: number }[] = [];
    if (typeof data[0] === "number") {
      chartData = data.map((y, idx) => ({ x: idx + 1, y }));
    } else if (typeof data[0] === "object") {
      chartData = data;
    }

    switch (visualization) {
      case "LineChart":
        return (
          <div className="w-full h-72 mt-4">
            <ResponsiveContainer>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="x" />
                <YAxis
                  domain={[
                    (dataMin: number) => Math.floor(dataMin * 100) / 100 - 0.01,
                    (dataMax: number) => Math.ceil(dataMax * 100) / 100 + 0.01,
                  ]}
                />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="y"
                  stroke="#8884d8"
                  activeDot={{ r: 8 }}
                  name="Value"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        );
      case "BarChart":
        return (
          <div className="w-full h-72 mt-4">
            <ResponsiveContainer>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="x" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="y" fill="#82ca9d" name="Value" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      case "PieChart":
        return (
          <div className="w-full h-72 mt-4 flex justify-center items-center">
            <ResponsiveContainer width="60%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="y"
                  nameKey="x"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  label
                >
                  {chartData.map((entry, idx) => (
                    <Cell
                      key={`cell-${idx}`}
                      fill={
                        ["#8884d8", "#82ca9d", "#ffc658", "#ff8042"][idx % 4]
                      }
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        );
      case "AreaChart":
        return (
          <div className="w-full h-72 mt-4">
            <ResponsiveContainer>
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="x" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="y"
                  stroke="#8884d8"
                  fill="#8884d8"
                  name="Value"
                />
                <Legend />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        );
      case "RadarChart":
        return (
          <div className="w-full h-72 mt-4 flex justify-center items-center">
            <ResponsiveContainer width="60%" height="100%">
              <RadarChart data={chartData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="x" />
                <PolarRadiusAxis />
                <Radar
                  name="Value"
                  dataKey="y"
                  stroke="#8884d8"
                  fill="#8884d8"
                  fillOpacity={0.6}
                />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        );
      case "ScatterChart":
        return (
          <div className="w-full h-72 mt-4">
            <ResponsiveContainer>
              <ScatterChart>
                <CartesianGrid />
                <XAxis dataKey="x" name="x" />
                <YAxis dataKey="y" name="y" />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                <Legend />
                <Scatter name="Value" data={chartData} fill="#8884d8" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        );
      default:
        return (
          <div className="text-xs text-gray-500 mt-2">
            Visualization: {visualization} (not supported)
          </div>
        );
    }
  }

  return (
    <Card className="h-full flex flex-col shadow-xl border-0 bg-white/80 backdrop-blur-sm p-0">
      {/* Header */}
      <div className="p-6 border-b bg-gradient-to-r from-emerald-50 via-blue-50 to-cyan-50 rounded-t-lg">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-xl shadow-lg">
            <Waves className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">FloatChat</h2>
            <p className="text-sm text-gray-600">ARGO Ocean Data Assistant</p>
          </div>
        </div>

        {contextMessage && (
          <div className="mt-4 p-4 bg-gradient-to-r from-emerald-100 to-blue-100 rounded-xl border border-emerald-200 shadow-sm">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-xs text-emerald-800 font-semibold mb-2 uppercase tracking-wide">
                  Selected Float Context
                </p>
                <p className="text-sm text-emerald-700 leading-relaxed">
                  {contextMessage}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setContextMessage("")}
                className="h-8 w-8 p-0 text-emerald-600 hover:text-emerald-800 hover:bg-emerald-200/50 rounded-full"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-6" ref={scrollAreaRef}>
        <div className="space-y-6 mb-2">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <div className="p-4 bg-gradient-to-br from-emerald-100 to-blue-100 rounded-2xl w-fit mx-auto mb-6 shadow-lg">
                <Bot className="h-16 w-16 text-emerald-600 mx-auto" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Welcome to FloatChat
              </h3>
              <p className="text-gray-600 max-w-md mx-auto mb-6 leading-relaxed">
                Ask me about ARGO ocean float data, oceanographic measurements,
                or select a float on the map for specific information.
              </p>
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-6 max-w-sm mx-auto">
                <p className="text-sm font-semibold text-gray-700 mb-3">
                  Try asking:
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    &quot;Show me recent temperature data&quot;
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    &quot;What are ARGO floats?&quot;
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                    &quot;Find floats in the Indian Ocean&quot;
                  </li>
                </ul>
              </div>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-4",
                message.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {message.role === "assistant" && (
                <div className="p-3 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-full shadow-lg flex-shrink-0">
                  <Bot className="h-5 w-5 text-white" />
                </div>
              )}

              <div
                className={cn(
                  "max-w-[80%] rounded-2xl p-4 shadow-lg",
                  message.role === "user"
                    ? "bg-gradient-to-r from-emerald-600 to-blue-600 text-white"
                    : "bg-white border border-gray-100"
                )}
              >
                <div
                  className={cn(
                    "text-sm leading-relaxed whitespace-pre-wrap",
                    message.role === "assistant"
                      ? "text-gray-800"
                      : "text-white"
                  )}
                >
                  {message.role === "assistant" ? (
                    <>
                      <ReactMarkdown>
                        {message.response || message.content}
                      </ReactMarkdown>
                      {renderRecharts(message.visualization, message.data)}
                      {message.reasons && (
                        <div className="mt-2 text-xs text-gray-500">
                          <strong>Reasoning:</strong> {message.reasons}
                        </div>
                      )}
                      {message.tools_called &&
                        message.tools_called.length > 0 && (
                          <div className="mt-2 text-xs text-gray-500">
                            <strong>Tools Used:</strong>
                            <ul className="list-disc ml-4">
                              {message.tools_called.map((tool, idx) => (
                                <li key={idx}>
                                  <span className="font-semibold">
                                    {tool.name}
                                  </span>
                                  {tool.input && (
                                    <>
                                      {" "}
                                      <span className="text-gray-400">
                                        input:
                                      </span>{" "}
                                      {tool.input}
                                    </>
                                  )}
                                  {tool.output && (
                                    <>
                                      {" "}
                                      <span className="text-gray-400">
                                        output:
                                      </span>{" "}
                                      {tool.output}
                                    </>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                    </>
                  ) : (
                    message.content
                  )}
                </div>
              </div>

              {message.role === "user" && (
                <div className="p-3 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full shadow-lg flex-shrink-0">
                  <User className="h-5 w-5 text-gray-600" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-4 justify-start">
              <div className="p-3 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-full shadow-lg">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce" />
                  <div
                    className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  />
                  <div
                    className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-6 border-t bg-gradient-to-r from-gray-50 to-blue-50">
        <form onSubmit={onSubmit} className="flex gap-3">
          <Input
            name="message"
            value={input}
            onChange={handleInputChange}
            placeholder={
              selectedFloat
                ? `Ask about Float ${selectedFloat.platform}...`
                : "Ask about ARGO ocean data..."
            }
            disabled={isLoading}
            className="flex-1 bg-white/80 backdrop-blur-sm border-gray-200 focus:border-emerald-500 focus:ring-emerald-500/20 rounded-xl px-4 py-3 text-sm shadow-sm"
          />
          <Button
            type="submit"
            disabled={isLoading || !input || input.trim().length === 0}
            className="bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 text-white shadow-lg rounded-xl px-6 py-3 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </Card>
  );
}
