"use client";

import { useState } from "react";
import { ChatInterface } from "@/components/chat-interface";
import { WorldMap } from "@/components/world-map";

interface ArgoFloat {
  id: string;
  lat: number;
  lng: number;
  platform: string;
  date: string;
  cycle: number;
}

export default function ChatPage() {
  const [selectedFloat, setSelectedFloat] = useState<ArgoFloat | null>(null);

  const handleFloatSelect = (float: ArgoFloat) => {
    setSelectedFloat(float);
    console.log("[v0] Float selected:", float);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col lg:flex-row bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Left side - Chat Interface */}
      <div className="w-full lg:w-1/2 p-4 flex flex-col">
        <ChatInterface selectedFloat={selectedFloat} />
      </div>

      {/* Right side - World Map */}
      <div className="w-full lg:w-1/2 p-4 flex flex-col">
        <WorldMap
          onFloatSelect={handleFloatSelect}
          selectedFloat={selectedFloat}
        />
      </div>
    </div>
  );
}
