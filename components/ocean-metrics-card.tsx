import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Globe,
  Thermometer,
  Droplets,
  Activity,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

export function OceanMetricsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="border-emerald-100 bg-gradient-to-br from-emerald-50 to-white">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-emerald-900">
            Active Floats
          </CardTitle>
          <Globe className="h-4 w-4 text-emerald-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-emerald-900">3,847</div>
          <div className="flex items-center gap-1 text-xs text-emerald-700">
            <TrendingUp className="h-3 w-3" />
            <span>+12 from yesterday</span>
          </div>
          <Badge
            variant="secondary"
            className="mt-2 bg-emerald-100 text-emerald-800"
          >
            Global Network
          </Badge>
        </CardContent>
      </Card>

      <Card className="border-blue-100 bg-gradient-to-br from-blue-50 to-white">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-blue-900">
            Avg Temperature
          </CardTitle>
          <Thermometer className="h-4 w-4 text-blue-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-blue-900">14.2°C</div>
          <div className="flex items-center gap-1 text-xs text-blue-700">
            <TrendingUp className="h-3 w-3" />
            <span>+0.3°C this month</span>
          </div>
          <Badge variant="secondary" className="mt-2 bg-blue-100 text-blue-800">
            Surface Layer
          </Badge>
        </CardContent>
      </Card>

      <Card className="border-cyan-100 bg-gradient-to-br from-cyan-50 to-white">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-cyan-900">
            Avg Salinity
          </CardTitle>
          <Droplets className="h-4 w-4 text-cyan-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-cyan-900">34.7 PSU</div>
          <div className="flex items-center gap-1 text-xs text-cyan-700">
            <TrendingDown className="h-3 w-3" />
            <span>-0.1 PSU this month</span>
          </div>
          <Badge variant="secondary" className="mt-2 bg-cyan-100 text-cyan-800">
            Mixed Layer
          </Badge>
        </CardContent>
      </Card>

      <Card className="border-purple-100 bg-gradient-to-br from-purple-50 to-white">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-purple-900">
            BGC Floats
          </CardTitle>
          <Activity className="h-4 w-4 text-purple-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-purple-900">1,234</div>
          <div className="flex items-center gap-1 text-xs text-purple-700">
            <TrendingUp className="h-3 w-3" />
            <span>+8 new deployments</span>
          </div>
          <Badge
            variant="secondary"
            className="mt-2 bg-purple-100 text-purple-800"
          >
            Bio-Geo-Chemical
          </Badge>
        </CardContent>
      </Card>
    </div>
  );
}
