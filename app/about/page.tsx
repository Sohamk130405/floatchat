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
  Waves,
  Database,
  Globe,
  Brain,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-blue-100 rounded-2xl">
              <Waves className="h-12 w-12 text-blue-600" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            About FloatChat
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            An AI-powered conversational interface for ARGO ocean float data
            discovery and visualization
          </p>
        </div>

        {/* What is FloatChat */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-blue-600" />
              What is FloatChat?
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700">
              FloatChat is a revolutionary tool that combines artificial
              intelligence with comprehensive oceanographic data from the ARGO
              float network. It enables researchers, scientists, and ocean
              enthusiasts to explore and analyze ocean data through natural
              language conversations and interactive visualizations.
            </p>
            <p className="text-gray-700">
              By integrating with the ArgoVis API, FloatChat provides real-time
              access to temperature, salinity, and pressure measurements from
              thousands of autonomous floats deployed across the world&apos;s
              oceans.
            </p>
          </CardContent>
        </Card>

        {/* ARGO Program */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-green-600" />
              About the ARGO Program
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700">
              The ARGO program is a global network of autonomous profiling
              floats that measure temperature, salinity, and pressure in the
              Earth&apos;s oceans. With over 4,000 floats active at any time,
              ARGO provides critical data for understanding ocean circulation,
              climate change, and marine ecosystems.
            </p>
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">4,000+</div>
                <div className="text-sm text-gray-600">Active Floats</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">2,000m</div>
                <div className="text-sm text-gray-600">Depth Range</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  10 Days
                </div>
                <div className="text-sm text-gray-600">Cycle Frequency</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-purple-600" />
              Key Features
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  AI-Powered Conversations
                </h4>
                <p className="text-gray-600 text-sm">
                  Ask questions in natural language and receive intelligent
                  responses about ocean data, float measurements, and
                  oceanographic phenomena.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Interactive World Map
                </h4>
                <p className="text-gray-600 text-sm">
                  Visualize float locations globally and click on specific
                  floats to get detailed information and contextual analysis.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Real-time Data Access
                </h4>
                <p className="text-gray-600 text-sm">
                  Direct integration with the ArgoVis API ensures you always
                  have access to the latest oceanographic measurements and float
                  positions.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Contextual Analysis
                </h4>
                <p className="text-gray-600 text-sm">
                  When you select a float on the map, the AI assistant provides
                  targeted information about that specific float&apos;s data and
                  location.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technology Stack */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5 text-orange-600" />
              Technology Stack
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="secondary">Next.js</Badge>
              <Badge variant="secondary">AI SDK</Badge>
              <Badge variant="secondary">Groq</Badge>
              <Badge variant="secondary">Gemma 2</Badge>
              <Badge variant="secondary">Leaflet</Badge>
              <Badge variant="secondary">ArgoVis API</Badge>
              <Badge variant="secondary">shadcn/ui</Badge>
              <Badge variant="secondary">Tailwind CSS</Badge>
            </div>
            <p className="text-gray-700 text-sm">
              FloatChat is built using modern web technologies to ensure fast,
              responsive, and reliable access to ocean data. The AI capabilities
              are powered by Groq&apos;s infrastructure and Gemma 2 language
              model, while the mapping functionality uses Leaflet for smooth
              interactions.
            </p>
          </CardContent>
        </Card>

        {/* Get Started */}
        <Card>
          <CardHeader>
            <CardTitle>Ready to Explore?</CardTitle>
            <CardDescription>
              Start your journey into ocean data discovery with FloatChat
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild className="bg-blue-600 hover:bg-blue-700">
                <Link href="/chat">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Launch FloatChat
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <a
                  href="https://argovis.colorado.edu"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Visit ArgoVis
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
