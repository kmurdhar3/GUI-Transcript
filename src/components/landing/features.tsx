import { Card, CardContent } from "@/components/ui/card";
import {
  Zap,
  Globe,
  Download,
  Search,
  Lock,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Extract transcripts in seconds, not minutes. Our optimized infrastructure processes videos at incredible speeds.",
  },
  {
    icon: Globe,
    title: "Multi-Language Support",
    description:
      "Support for 100+ languages with automatic detection. Get accurate transcripts regardless of the video language.",
  },
  {
    icon: Download,
    title: "Multiple Formats",
    description:
      "Export in TXT, SRT, VTT, or JSON. Choose the format that works best for your workflow.",
  },
  {
    icon: Search,
    title: "Searchable Transcripts",
    description:
      "Full-text search with timestamps. Find exactly what you're looking for in seconds.",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description:
      "Your data is encrypted and never shared. We take your privacy seriously with enterprise-grade security.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered",
    description:
      "Advanced AI ensures 99%+ accuracy. Our models are trained on millions of hours of content.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl">
            Everything you need to extract transcripts
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful features designed for professionals who demand speed,
            accuracy, and reliability.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-border/50"
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-xl">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
