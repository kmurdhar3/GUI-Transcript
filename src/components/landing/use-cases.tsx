"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const useCases = [
  {
    id: "marketers",
    label: "Marketers",
    title: "Repurpose Video Content at Scale",
    description:
      "Transform YouTube videos into blog posts, social media content, and email campaigns in minutes.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    benefits: [
      "Convert videos to SEO-optimized blog posts",
      "Extract quotes for social media",
      "Create email newsletter content",
      "Analyze competitor video strategies",
    ],
  },
  {
    id: "creators",
    label: "Creators",
    title: "Enhance Your Content Workflow",
    description:
      "Save hours on video editing and content creation with instant transcripts and captions.",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80",
    benefits: [
      "Generate accurate captions automatically",
      "Create show notes and descriptions",
      "Repurpose content across platforms",
      "Improve video accessibility",
    ],
  },
  {
    id: "journalists",
    label: "Journalists",
    title: "Research and Verify Faster",
    description:
      "Quickly extract quotes, verify statements, and research stories from video sources.",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80",
    benefits: [
      "Extract accurate quotes with timestamps",
      "Search through hours of footage instantly",
      "Verify statements and fact-check",
      "Build comprehensive research archives",
    ],
  },
  {
    id: "researchers",
    label: "Researchers",
    title: "Analyze Video Data Efficiently",
    description:
      "Process large volumes of video content for academic research and data analysis.",
    image: "https://images.unsplash.com/photo-1532619187608-e5375cab36aa?w=800&q=80",
    benefits: [
      "Bulk extract from entire channels",
      "Analyze trends and patterns",
      "Export data for further analysis",
      "Collaborate with research teams",
    ],
  },
];

export function UseCases() {
  const [activeTab, setActiveTab] = useState("marketers");

  return (
    <section id="use-cases" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl">
            Built for your workflow
          </h2>
          <p className="text-lg text-muted-foreground">
            Whether you're creating content, conducting research, or analyzing
            data, we've got you covered.
          </p>
        </div>

        {/* Use Cases Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-2 md:grid-cols-4 h-auto mb-12">
            {useCases.map((useCase) => (
              <TabsTrigger
                key={useCase.id}
                value={useCase.id}
                className="text-sm md:text-base py-3"
              >
                {useCase.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {useCases.map((useCase) => (
            <TabsContent key={useCase.id} value={useCase.id}>
              <Card className="border-border/50 overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-2 gap-0">
                    {/* Image */}
                    <div className="relative aspect-[4/3] md:aspect-auto">
                      <img
                        src={useCase.image}
                        alt={useCase.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden" />
                    </div>

                    {/* Content */}
                    <div className="p-8 md:p-12 space-y-6">
                      <div className="space-y-3">
                        <h3 className="font-display font-bold text-2xl md:text-3xl">
                          {useCase.title}
                        </h3>
                        <p className="text-muted-foreground text-lg">
                          {useCase.description}
                        </p>
                      </div>

                      {/* Benefits */}
                      <ul className="space-y-3">
                        {useCase.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-foreground">{benefit}</span>
                          </li>
                        ))}
                      </ul>

                      {/* CTA */}
                      <Button
                        size="lg"
                        className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:opacity-90 transition-all hover:scale-[1.02]"
                      >
                        Get Started
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
