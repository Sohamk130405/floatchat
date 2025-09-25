"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { Thermometer } from "lucide-react";

const temperatureData = [
  { depth: 0, temp: 24.5, month: "Jan" },
  { depth: 50, temp: 22.1, month: "Jan" },
  { depth: 100, temp: 18.7, month: "Jan" },
  { depth: 200, temp: 15.2, month: "Jan" },
  { depth: 500, temp: 8.9, month: "Jan" },
  { depth: 1000, temp: 4.2, month: "Jan" },
  { depth: 1500, temp: 2.8, month: "Jan" },
  { depth: 2000, temp: 1.9, month: "Jan" },
];

const monthlyTrends = [
  { month: "Jan", surface: 24.5, deep: 1.9 },
  { month: "Feb", surface: 24.8, deep: 2.0 },
  { month: "Mar", surface: 25.2, deep: 2.1 },
  { month: "Apr", surface: 25.8, deep: 2.0 },
  { month: "May", surface: 26.1, deep: 1.9 },
  { month: "Jun", surface: 26.5, deep: 1.8 },
];

export function TemperatureChart() {
  return (
    <div className="space-y-6">
      <Card className="border-red-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-900">
            <Thermometer className="h-5 w-5" />
            Temperature Profile
          </CardTitle>
          <CardDescription>
            Depth vs Temperature (°C) - North Atlantic
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={temperatureData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#fee2e2" />
              <XAxis
                dataKey="depth"
                stroke="#991b1b"
                fontSize={12}
                tickFormatter={(value) => `${value}m`}
              />
              <YAxis
                stroke="#991b1b"
                fontSize={12}
                tickFormatter={(value) => `${value}°C`}
              />
              <Tooltip
                formatter={(value: number) => [`${value}°C`, "Temperature"]}
                labelFormatter={(label) => `Depth: ${label}m`}
                contentStyle={{
                  backgroundColor: "#fef2f2",
                  border: "1px solid #fecaca",
                  borderRadius: "8px",
                }}
              />
              <Area
                type="monotone"
                dataKey="temp"
                stroke="#dc2626"
                fill="url(#tempGradient)"
                strokeWidth={2}
              />
              <defs>
                <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#dc2626" stopOpacity={0.1} />
                </linearGradient>
              </defs>
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-orange-100">
        <CardHeader>
          <CardTitle className="text-orange-900">
            Monthly Temperature Trends
          </CardTitle>
          <CardDescription>Surface vs Deep Water Temperature</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#fed7aa" />
              <XAxis dataKey="month" stroke="#c2410c" fontSize={12} />
              <YAxis
                stroke="#c2410c"
                fontSize={12}
                tickFormatter={(value) => `${value}°C`}
              />
              <Tooltip
                formatter={(value: number, name: string) => [
                  `${value}°C`,
                  name === "surface" ? "Surface" : "Deep Water",
                ]}
                contentStyle={{
                  backgroundColor: "#fff7ed",
                  border: "1px solid #fdba74",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="surface"
                stroke="#ea580c"
                strokeWidth={2}
                name="surface"
              />
              <Line
                type="monotone"
                dataKey="deep"
                stroke="#9a3412"
                strokeWidth={2}
                name="deep"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
