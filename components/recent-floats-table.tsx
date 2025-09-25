"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Activity,
  MapPin,
  Calendar,
  Thermometer,
  Droplets,
  ExternalLink,
} from "lucide-react";

// Mock data for recent floats
const mockRecentFloats = [
  {
    id: "4902916",
    platform: "4902916",
    lat: 45.23,
    lng: -125.34,
    lastUpdate: "2024-01-15T14:30:00Z",
    temperature: 12.4,
    salinity: 34.2,
    depth: 1850,
    status: "Active",
    region: "North Pacific",
    cycle: 245,
    batteryLevel: 87,
  },
  {
    id: "4902917",
    platform: "4902917",
    lat: -23.45,
    lng: 67.89,
    lastUpdate: "2024-01-15T12:15:00Z",
    temperature: 18.7,
    salinity: 35.1,
    depth: 2000,
    status: "Transmitting",
    region: "Indian Ocean",
    cycle: 189,
    batteryLevel: 92,
  },
  {
    id: "4902918",
    platform: "4902918",
    lat: 12.67,
    lng: -45.23,
    lastUpdate: "2024-01-15T16:45:00Z",
    temperature: 24.1,
    salinity: 36.8,
    depth: 1200,
    status: "Active",
    region: "South Atlantic",
    cycle: 312,
    batteryLevel: 78,
  },
  {
    id: "4902919",
    platform: "4902919",
    lat: -67.12,
    lng: 142.56,
    lastUpdate: "2024-01-15T08:20:00Z",
    temperature: 2.3,
    salinity: 34.6,
    depth: 1950,
    status: "Active",
    region: "Southern Ocean",
    cycle: 156,
    batteryLevel: 65,
  },
  {
    id: "4902920",
    platform: "4902920",
    lat: 78.34,
    lng: -15.67,
    lastUpdate: "2024-01-15T11:10:00Z",
    temperature: -1.2,
    salinity: 32.4,
    depth: 800,
    status: "Maintenance",
    region: "Arctic Ocean",
    cycle: 89,
    batteryLevel: 45,
  },
];

function getStatusColor(status: string) {
  switch (status) {
    case "Active":
      return "bg-green-100 text-green-800";
    case "Transmitting":
      return "bg-blue-100 text-blue-800";
    case "Maintenance":
      return "bg-yellow-100 text-yellow-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
}

function getBatteryColor(level: number) {
  if (level >= 80) return "text-green-600";
  if (level >= 50) return "text-yellow-600";
  return "text-red-600";
}

function formatDate(dateString: string) {
  const date = new Date(dateString);
  return (
    date.toLocaleDateString() +
    " " +
    date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  );
}

export function RecentFloatsTable() {
  return (
    <Card className="border-blue-100">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-blue-900">
          <Activity className="h-5 w-5" />
          Recent Float Activity
        </CardTitle>
        <CardDescription>
          Latest data from active ARGO floats worldwide
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border border-gray-200 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="font-semibold">Float ID</TableHead>
                <TableHead className="font-semibold">Location</TableHead>
                <TableHead className="font-semibold">Last Update</TableHead>
                <TableHead className="font-semibold">Temperature</TableHead>
                <TableHead className="font-semibold">Salinity</TableHead>
                <TableHead className="font-semibold">Max Depth</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
                <TableHead className="font-semibold">Battery</TableHead>
                <TableHead className="font-semibold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockRecentFloats.map((float) => (
                <TableRow key={float.id} className="hover:bg-gray-50">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                      <span className="font-medium text-gray-900">
                        {float.platform}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500">
                      Cycle {float.cycle}
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-gray-400" />
                      <span className="text-sm">
                        {float.lat.toFixed(2)}°, {float.lng.toFixed(2)}°
                      </span>
                    </div>
                    <div className="text-xs text-gray-500">{float.region}</div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-gray-400" />
                      <span className="text-sm">
                        {formatDate(float.lastUpdate)}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Thermometer className="h-3 w-3 text-red-500" />
                      <span className="text-sm font-medium">
                        {float.temperature}°C
                      </span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Droplets className="h-3 w-3 text-blue-500" />
                      <span className="text-sm font-medium">
                        {float.salinity} PSU
                      </span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <span className="text-sm">{float.depth}m</span>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant="secondary"
                      className={getStatusColor(float.status)}
                    >
                      {float.status}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-2 bg-gray-200 rounded-full">
                        <div
                          className={`h-2 rounded-full ${
                            float.batteryLevel >= 80
                              ? "bg-green-500"
                              : float.batteryLevel >= 50
                              ? "bg-yellow-500"
                              : "bg-red-500"
                          }`}
                          style={{ width: `${float.batteryLevel}%` }}
                        ></div>
                      </div>
                      <span
                        className={`text-xs font-medium ${getBatteryColor(
                          float.batteryLevel
                        )}`}
                      >
                        {float.batteryLevel}%
                      </span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            Showing {mockRecentFloats.length} of 3,847 active floats
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              Previous
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
