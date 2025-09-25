"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import {
  Globe,
  Thermometer,
  Droplets,
  Activity,
  AlertTriangle,
} from "lucide-react";

// Mock data for regional analysis
const regionData = [
  {
    region: "North Atlantic",
    floats: 847,
    temp: 14.2,
    salinity: 35.1,
    bgc: 234,
    anomalies: 3,
  },
  {
    region: "South Atlantic",
    floats: 623,
    temp: 16.8,
    salinity: 35.4,
    bgc: 187,
    anomalies: 1,
  },
  {
    region: "North Pacific",
    floats: 1234,
    temp: 15.6,
    salinity: 34.8,
    bgc: 456,
    anomalies: 7,
  },
  {
    region: "South Pacific",
    floats: 789,
    temp: 18.3,
    salinity: 35.2,
    bgc: 298,
    anomalies: 2,
  },
  {
    region: "Indian Ocean",
    floats: 623,
    temp: 19.1,
    salinity: 35.6,
    bgc: 189,
    anomalies: 4,
  },
  {
    region: "Southern Ocean",
    floats: 456,
    temp: 3.2,
    salinity: 34.2,
    bgc: 145,
    anomalies: 8,
  },
  {
    region: "Arctic Ocean",
    floats: 275,
    temp: -0.8,
    salinity: 32.8,
    bgc: 67,
    anomalies: 12,
  },
];

const temperatureTrends = [
  { month: "Jan", atlantic: 14.2, pacific: 15.6, indian: 19.1 },
  { month: "Feb", atlantic: 14.5, pacific: 15.8, indian: 19.3 },
  { month: "Mar", atlantic: 15.1, pacific: 16.2, indian: 19.0 },
  { month: "Apr", atlantic: 15.8, pacific: 16.8, indian: 18.7 },
  { month: "May", atlantic: 16.4, pacific: 17.2, indian: 18.4 },
  { month: "Jun", atlantic: 17.1, pacific: 17.8, indian: 18.1 },
];

const floatDistribution = [
  { name: "North Pacific", value: 1234, color: "#0ea5e9" },
  { name: "North Atlantic", value: 847, color: "#10b981" },
  { name: "South Pacific", value: 789, color: "#8b5cf6" },
  { name: "Indian Ocean", value: 623, color: "#f59e0b" },
  { name: "South Atlantic", value: 623, color: "#ef4444" },
  { name: "Southern Ocean", value: 456, color: "#06b6d4" },
  { name: "Arctic Ocean", value: 275, color: "#84cc16" },
];

const anomalyData = [
  { region: "Arctic Ocean", anomalies: 12, severity: "High" },
  { region: "Southern Ocean", anomalies: 8, severity: "Medium" },
  { region: "North Pacific", anomalies: 7, severity: "Medium" },
  { region: "Indian Ocean", anomalies: 4, severity: "Low" },
  { region: "North Atlantic", anomalies: 3, severity: "Low" },
  { region: "South Pacific", anomalies: 2, severity: "Low" },
  { region: "South Atlantic", anomalies: 1, severity: "Low" },
];

function getSeverityColor(severity: string) {
  switch (severity) {
    case "High":
      return "bg-red-100 text-red-800";
    case "Medium":
      return "bg-yellow-100 text-yellow-800";
    case "Low":
      return "bg-green-100 text-green-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
}

export function RegionalAnalysis() {
  return (
    <div className="space-y-6">
      <Card className="border-emerald-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-emerald-900">
            <Globe className="h-5 w-5" />
            Regional Ocean Analysis
          </CardTitle>
          <CardDescription>
            Comprehensive analysis of oceanographic data by region
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="temperature">Temperature</TabsTrigger>
              <TabsTrigger value="distribution">Distribution</TabsTrigger>
              <TabsTrigger value="anomalies">Anomalies</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {regionData.map((region) => (
                  <Card key={region.region} className="border-gray-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-gray-900">
                        {region.region}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600">
                          Active Floats
                        </span>
                        <span className="text-sm font-semibold text-gray-900">
                          {region.floats}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Thermometer className="h-3 w-3 text-red-500" />
                          <span className="text-xs text-gray-600">
                            Avg Temp
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">
                          {region.temp}°C
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Droplets className="h-3 w-3 text-blue-500" />
                          <span className="text-xs text-gray-600">
                            Avg Salinity
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">
                          {region.salinity} PSU
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Activity className="h-3 w-3 text-green-500" />
                          <span className="text-xs text-gray-600">
                            BGC Floats
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">
                          {region.bgc}
                        </span>
                      </div>

                      {region.anomalies > 0 && (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <AlertTriangle className="h-3 w-3 text-orange-500" />
                            <span className="text-xs text-gray-600">
                              Anomalies
                            </span>
                          </div>
                          <Badge
                            variant="secondary"
                            className="text-xs bg-orange-100 text-orange-800"
                          >
                            {region.anomalies}
                          </Badge>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="temperature" className="mt-6">
              <Card className="border-red-100">
                <CardHeader>
                  <CardTitle className="text-red-900">
                    Regional Temperature Trends
                  </CardTitle>
                  <CardDescription>
                    Monthly average surface temperatures by ocean basin
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={temperatureTrends}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#fee2e2" />
                      <XAxis dataKey="month" stroke="#991b1b" fontSize={12} />
                      <YAxis
                        stroke="#991b1b"
                        fontSize={12}
                        tickFormatter={(value) => `${value}°C`}
                      />
                      <Tooltip
                        formatter={(value: number, name: string) => [
                          `${value}°C`,
                          name.charAt(0).toUpperCase() + name.slice(1),
                        ]}
                        contentStyle={{
                          backgroundColor: "#fef2f2",
                          border: "1px solid #fecaca",
                          borderRadius: "8px",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="atlantic"
                        stroke="#dc2626"
                        strokeWidth={2}
                        name="atlantic"
                      />
                      <Line
                        type="monotone"
                        dataKey="pacific"
                        stroke="#2563eb"
                        strokeWidth={2}
                        name="pacific"
                      />
                      <Line
                        type="monotone"
                        dataKey="indian"
                        stroke="#7c3aed"
                        strokeWidth={2}
                        name="indian"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="distribution" className="mt-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-blue-100">
                  <CardHeader>
                    <CardTitle className="text-blue-900">
                      Float Distribution by Region
                    </CardTitle>
                    <CardDescription>
                      Total active floats per ocean basin
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={floatDistribution}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="value"
                          label={({ name, percent }) =>
                            `${name}: ${((percent as number) * 100).toFixed(
                              0
                            )}%`
                          }
                          labelLine={false}
                        >
                          {floatDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value: number) => [
                            value.toLocaleString(),
                            "Floats",
                          ]}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="border-green-100">
                  <CardHeader>
                    <CardTitle className="text-green-900">
                      Regional Statistics
                    </CardTitle>
                    <CardDescription>
                      Key metrics by ocean region
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={regionData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#dcfce7" />
                        <XAxis
                          dataKey="region"
                          stroke="#166534"
                          fontSize={10}
                          angle={-45}
                          textAnchor="end"
                          height={80}
                        />
                        <YAxis stroke="#166534" fontSize={12} />
                        <Tooltip
                          formatter={(value: number) => [
                            value.toLocaleString(),
                            "Active Floats",
                          ]}
                          contentStyle={{
                            backgroundColor: "#f0fdf4",
                            border: "1px solid #bbf7d0",
                            borderRadius: "8px",
                          }}
                        />
                        <Bar
                          dataKey="floats"
                          fill="#10b981"
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="anomalies" className="mt-6">
              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-orange-900">
                    <AlertTriangle className="h-5 w-5" />
                    Regional Anomaly Detection
                  </CardTitle>
                  <CardDescription>
                    Detected oceanographic anomalies by region
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {anomalyData.map((item) => (
                      <div
                        key={item.region}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <AlertTriangle className="h-5 w-5 text-orange-500" />
                          <div>
                            <h4 className="font-medium text-gray-900">
                              {item.region}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {item.anomalies} anomalies detected
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge
                            variant="secondary"
                            className={getSeverityColor(item.severity)}
                          >
                            {item.severity} Risk
                          </Badge>
                          <div className="text-right">
                            <div className="text-lg font-bold text-gray-900">
                              {item.anomalies}
                            </div>
                            <div className="text-xs text-gray-500">alerts</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-medium text-blue-900 mb-2">
                      Anomaly Types Detected
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-blue-800">
                          Temperature Spikes
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span className="text-blue-800">Salinity Changes</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-blue-800">Current Shifts</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span className="text-blue-800">BGC Variations</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
