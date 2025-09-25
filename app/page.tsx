import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Waves,
  MessageCircle,
  Globe,
  Database,
  Brain,
  BarChart3,
  Map,
  Search,
  TrendingUp,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-emerald-100 to-cyan-100 rounded-2xl shadow-lg">
              <Waves className="h-16 w-16 text-emerald-600" />
            </div>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6 text-balance">
            Discover Ocean Data with
            <span className="text-emerald-600 block">
              AI-Powered Conversations
            </span>
          </h1>

          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto text-pretty">
            FloatChat combines the power of artificial intelligence with
            comprehensive ARGO ocean float data, making oceanographic research
            accessible through natural language conversations and interactive
            visualizations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg"
            >
              <Link href="/chat">
                <MessageCircle className="h-5 w-5 mr-2" />
                Start Exploring Data
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-emerald-200 hover:bg-emerald-50 bg-transparent"
            >
              <Link href="/dashboard">
                <BarChart3 className="h-5 w-5 mr-2" />
                View Dashboard
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Powerful Features for Ocean Research
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Advanced tools designed specifically for oceanographers,
              researchers, and marine scientists
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="p-3 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-xl w-fit">
                  <Brain className="h-6 w-6 text-emerald-600" />
                </div>
                <CardTitle className="text-emerald-900">
                  AI-Powered Analysis
                </CardTitle>
                <CardDescription>
                  Ask questions in natural language and get intelligent insights
                  from ARGO float data using advanced LLMs
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="p-3 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl w-fit">
                  <Globe className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-blue-900">
                  Interactive World Map
                </CardTitle>
                <CardDescription>
                  Visualize float locations globally with real-time data and
                  select specific floats for detailed analysis
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="p-3 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl w-fit">
                  <Database className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-purple-900">
                  Real-time Data Access
                </CardTitle>
                <CardDescription>
                  Direct integration with ArgoVis API for the latest
                  oceanographic measurements and profile data
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="p-3 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl w-fit">
                  <BarChart3 className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle className="text-orange-900">
                  Advanced Visualizations
                </CardTitle>
                <CardDescription>
                  Create depth-time plots, profile comparisons, and trajectory
                  maps with interactive charts
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="p-3 bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-xl w-fit">
                  <Search className="h-6 w-6 text-cyan-600" />
                </div>
                <CardTitle className="text-cyan-900">
                  Smart Query System
                </CardTitle>
                <CardDescription>
                  Natural language processing to convert questions into precise
                  database queries and visualizations
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="p-3 bg-gradient-to-br from-green-100 to-green-200 rounded-xl w-fit">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-green-900">Trend Analysis</CardTitle>
                <CardDescription>
                  Identify patterns and trends in oceanographic data with
                  AI-powered statistical analysis
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-emerald-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              See FloatChat in Action
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the power of AI-driven ocean data exploration
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-lg border border-emerald-100">
                <h3 className="font-semibold text-emerald-900 mb-3">
                  Example Queries
                </h3>
                <div className="space-y-3">
                  <div className="p-3 bg-emerald-50 rounded-lg">
                    <p className="text-sm text-emerald-800">
                      &quot;Show me salinity profiles near the equator in March
                      2023&quot;
                    </p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                      &quot;Compare BGC parameters in the Arabian Sea for the
                      last 6 months&quot;
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <p className="text-sm text-purple-800">
                      &quot;What are the nearest ARGO floats to coordinates
                      15°N, 68°E?&quot;
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100">
                <h3 className="font-semibold text-blue-900 mb-3">
                  Key Capabilities
                </h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    Natural language to SQL query conversion
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    Real-time ARGO float data integration
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    Interactive geospatial visualizations
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    Multi-parameter analysis and comparison
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
              <div className="aspect-video bg-gradient-to-br from-emerald-100 to-blue-100 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Map className="h-16 w-16 text-emerald-600 mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Interactive Dashboard
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Real-time ocean data visualization
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-emerald-600 to-cyan-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Explore Ocean Data?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Join researchers worldwide in discovering insights from ARGO float
            data through AI-powered conversations
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="bg-white text-emerald-600 hover:bg-emerald-50"
            >
              <Link href="/chat">
                <MessageCircle className="h-5 w-5 mr-2" />
                Start FloatChat
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 bg-transparent"
            >
              <Link href="/dashboard">
                <BarChart3 className="h-5 w-5 mr-2" />
                View Dashboard
              </Link>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <Badge
              variant="secondary"
              className="bg-white/20 text-white border-white/30"
            >
              ARGO Data
            </Badge>
            <Badge
              variant="secondary"
              className="bg-white/20 text-white border-white/30"
            >
              AI-Powered
            </Badge>
            <Badge
              variant="secondary"
              className="bg-white/20 text-white border-white/30"
            >
              Real-time
            </Badge>
            <Badge
              variant="secondary"
              className="bg-white/20 text-white border-white/30"
            >
              Interactive Maps
            </Badge>
            <Badge
              variant="secondary"
              className="bg-white/20 text-white border-white/30"
            >
              Natural Language
            </Badge>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-4">
            <div className="p-2 bg-emerald-600 rounded-lg">
              <Waves className="h-6 w-6 text-white" />
            </div>
          </div>
          <h3 className="text-xl font-bold mb-2">FloatChat</h3>
          <p className="text-gray-400 mb-4">
            AI-powered ARGO ocean data discovery and visualization
          </p>
          <p className="text-sm text-gray-500">
            Built for oceanographers, researchers, and marine scientists
            worldwide
          </p>
        </div>
      </footer>
    </div>
  );
}
