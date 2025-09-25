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
  ScatterChart,
  Scatter,
} from "recharts";
import { Droplets } from "lucide-react";

const salinityData = [
  { depth: 0, salinity: 35.2, density: 1024.5 },
  { depth: 50, salinity: 35.4, density: 1025.1 },
  { depth: 100, salinity: 35.6, density: 1025.8 },
  { depth: 200, salinity: 35.8, density: 1026.2 },
  { depth: 500, salinity: 34.9, density: 1027.1 },
  { depth: 1000, salinity: 34.7, density: 1027.8 },
  { depth: 1500, salinity: 34.6, density: 1028.2 },
  { depth: 2000, salinity: 34.7, density: 1028.5 },
];

const tsSData = [
  { temp: 24.5, salinity: 35.2, depth: 0 },
  { temp: 22.1, salinity: 35.4, depth: 50 },
  { temp: 18.7, salinity: 35.6, depth: 100 },
  { temp: 15.2, salinity: 35.8, depth: 200 },
  { temp: 8.9, salinity: 34.9, depth: 500 },
  { temp: 4.2, salinity: 34.7, depth: 1000 },
  { temp: 2.8, salinity: 34.6, depth: 1500 },
  { temp: 1.9, salinity: 34.7, depth: 2000 },
];

export function SalinityDepthChart() {
  return (
    <div className="space-y-6">
      <Card className="border-blue-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-900">
            <Droplets className="h-5 w-5" />
            Salinity Profile
          </CardTitle>
          <CardDescription>
            Depth vs Salinity (PSU) - Pacific Ocean
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salinityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#dbeafe" />
              <XAxis
                dataKey="depth"
                stroke="#1e40af"
                fontSize={12}
                tickFormatter={(value) => `${value}m`}
              />
              <YAxis
                stroke="#1e40af"
                fontSize={12}
                domain={["dataMin - 0.5", "dataMax + 0.5"]}
                tickFormatter={(value) => `${value} PSU`}
              />
              <Tooltip
                formatter={(value: number) => [`${value} PSU`, "Salinity"]}
                labelFormatter={(label) => `Depth: ${label}m`}
                contentStyle={{
                  backgroundColor: "#eff6ff",
                  border: "1px solid #93c5fd",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="salinity"
                stroke="#2563eb"
                strokeWidth={2}
                dot={{ fill: "#2563eb", strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-cyan-100">
        <CardHeader>
          <CardTitle className="text-cyan-900">
            Temperature-Salinity Diagram
          </CardTitle>
          <CardDescription>T-S relationship colored by depth</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <ScatterChart data={tsSData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cffafe" />
              <XAxis
                dataKey="temp"
                stroke="#0891b2"
                fontSize={12}
                tickFormatter={(value) => `${value}°C`}
              />
              <YAxis
                dataKey="salinity"
                stroke="#0891b2"
                fontSize={12}
                domain={["dataMin - 0.2", "dataMax + 0.2"]}
                tickFormatter={(value) => `${value} PSU`}
              />
              <Tooltip
                formatter={(value: number, name: string) => [
                  name === "salinity" ? `${value} PSU` : `${value}°C`,
                  name === "salinity" ? "Salinity" : "Temperature",
                ]}
                labelFormatter={(label, payload) =>
                  payload && payload[0]
                    ? `Depth: ${payload[0].payload.depth}m`
                    : ""
                }
                contentStyle={{
                  backgroundColor: "#ecfeff",
                  border: "1px solid #67e8f9",
                  borderRadius: "8px",
                }}
              />
              <Scatter dataKey="salinity" fill="#0891b2" />
            </ScatterChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
