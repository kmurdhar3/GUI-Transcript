"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Content Marketing Manager",
    company: "TechFlow",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    rating: 5,
    text: "This tool has completely transformed our content workflow. We're now able to repurpose video content 10x faster than before. The accuracy is incredible!",
  },
  {
    name: "Michael Rodriguez",
    role: "YouTube Creator",
    company: "Tech Reviews Daily",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    rating: 5,
    text: "As a full-time creator, time is money. This service saves me hours every week on caption generation and show notes. Absolutely worth every penny.",
  },
  {
    name: "Dr. Emily Watson",
    role: "Research Scientist",
    company: "Stanford University",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    rating: 5,
    text: "The bulk extraction feature is a game-changer for academic research. We processed over 500 videos for our study in just a few hours. Remarkable!",
  },
  {
    name: "James Park",
    role: "Digital Journalist",
    company: "Global News Network",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    rating: 5,
    text: "The timestamp accuracy is crucial for my work. Being able to quickly find and verify quotes from video sources has made my job so much easier.",
  },
  {
    name: "Lisa Thompson",
    role: "Social Media Manager",
    company: "BrandBoost",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80",
    rating: 5,
    text: "We use this daily to extract quotes and create social media content from our video library. The multi-format export is exactly what we needed.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl">
            Loved by thousands of professionals
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-6 h-6 fill-[#F59E0B] text-[#F59E0B]"
                />
              ))}
            </div>
            <span className="text-lg font-semibold">4.9/5</span>
            <span className="text-muted-foreground">from 2,847 reviews</span>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="max-w-5xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                  <Card className="h-full border-border/50 hover:shadow-lg transition-shadow">
                    <CardContent className="p-6 space-y-4">
                      {/* Rating */}
                      <div className="flex">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                          />
                        ))}
                      </div>

                      {/* Testimonial Text */}
                      <p className="text-foreground leading-relaxed">
                        "{testimonial.text}"
                      </p>

                      {/* Author */}
                      <div className="flex items-center gap-3 pt-4 border-t border-border">
                        <Avatar>
                          <AvatarImage
                            src={testimonial.avatar}
                            alt={testimonial.name}
                          />
                          <AvatarFallback>
                            {testimonial.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-sm">
                            {testimonial.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {testimonial.role} at {testimonial.company}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>

        {/* View All Link */}
        <div className="text-center mt-8">
          <Button variant="link" asChild>
            <a href="/testimonials" className="text-primary">
              View all testimonials →
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
