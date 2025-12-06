"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Sparkles } from "lucide-react";

export function FinalCTA() {
  const [url, setUrl] = useState("");

  const handleExtract = () => {
    console.log("Extracting transcript for:", url);
    // Handle extraction logic
  };

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>

          {/* Headline */}
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl">
            Ready to extract your first transcript?
          </h2>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Join 50,000+ professionals who trust us with their video transcription
            needs. Start for free, no credit card required.
          </p>

          {/* URL Input */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
            <Input
              type="url"
              placeholder="Paste YouTube URL here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1 h-14 text-base"
            />
            <Button
              size="lg"
              onClick={handleExtract}
              className="h-14 px-8 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:opacity-90 transition-all hover:scale-[1.02] shadow-lg"
            >
              Extract Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          {/* Secondary CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button variant="outline" size="lg" asChild>
              <a href="/bulk">Bulk Extract</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/api">View API Docs</a>
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <a href="/discord">Join Discord →</a>
            </Button>
          </div>

          {/* Trust Line */}
          <p className="text-sm text-muted-foreground pt-4">
            Free tier available • No credit card required • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
