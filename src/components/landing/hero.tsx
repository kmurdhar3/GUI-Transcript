"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Star, Shield, Users, ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  const [url, setUrl] = useState("");

  const handleExtract = () => {
    console.log("Extracting transcript for:", url);
    // Handle extraction logic
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Badge */}
            <Badge
              variant="secondary"
              className="animate-fade-up inline-flex items-center gap-2 px-4 py-2"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">
                Trusted by 50,000+ creators
              </span>
            </Badge>

            {/* Headline */}
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight text-balance animate-fade-up-delay-1">
              Extract YouTube Transcripts in{" "}
              <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
                Seconds
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed animate-fade-up-delay-2">
              Get accurate transcripts from any YouTube video instantly. Perfect
              for content creators, researchers, and marketers who need fast,
              reliable text extraction.
            </p>

            {/* URL Input */}
            <div className="flex flex-col sm:flex-row gap-3 animate-fade-up-delay-3">
              <Input
                type="url"
                placeholder="Paste YouTube URL here..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1 h-12 text-base"
              />
              <Button
                size="lg"
                onClick={handleExtract}
                className="h-12 px-8 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:opacity-90 transition-all hover:scale-[1.02] shadow-lg"
              >
                Extract Transcript
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            {/* Secondary CTAs */}
            <div className="flex flex-wrap gap-3 animate-fade-up-delay-3">
              <Button variant="outline" size="lg" asChild>
                <a href="/bulk">Extract in Bulk/Channel</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="/api">YouTube Transcript API</a>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-4 animate-fade-up-delay-3">
              {/* Star Rating */}
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]"
                    />
                  ))}
                </div>
                <span className="text-sm font-medium">4.9/5</span>
                <span className="text-sm text-muted-foreground">
                  (2,847 reviews)
                </span>
              </div>

              {/* Divider */}
              <div className="h-6 w-px bg-border" />

              {/* SSL Badge */}
              <div className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
                <Shield className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium">SSL Secured</span>
              </div>

              {/* Divider */}
              <div className="h-6 w-px bg-border" />

              {/* User Count */}
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium font-mono">
                  50,000+ users
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="relative lg:block hidden">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border bg-card">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80"
                  alt="YouTube Transcript Extraction Interface"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-background/95 backdrop-blur-sm border border-border rounded-xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">
                      Transcript extracted in 2.3s
                    </p>
                    <p className="text-xs text-muted-foreground">
                      99.8% accuracy • 15,234 words
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
