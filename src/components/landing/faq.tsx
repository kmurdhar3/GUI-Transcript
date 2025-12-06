import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "How accurate are the transcripts?",
    answer:
      "Our AI-powered transcription achieves 99%+ accuracy for clear audio. The accuracy depends on audio quality, accents, and background noise. We use advanced speech recognition models trained on millions of hours of content.",
  },
  {
    question: "What video formats are supported?",
    answer:
      "We support all YouTube videos, including public, unlisted, and private videos (with proper access). Simply paste the YouTube URL and we'll handle the rest. We also support YouTube Shorts and live stream recordings.",
  },
  {
    question: "Can I extract transcripts in bulk?",
    answer:
      "Yes! Our bulk extraction feature allows you to process entire channels or playlists at once. This is perfect for researchers, content teams, and anyone working with large video libraries. Check out our Bulk Extract page for more details.",
  },
  {
    question: "What export formats are available?",
    answer:
      "You can export transcripts in multiple formats: plain text (TXT), SubRip (SRT), WebVTT (VTT), and JSON. Each format includes timestamps and can be customized to your needs.",
  },
  {
    question: "Is there an API available?",
    answer:
      "Yes, we offer a robust REST API for developers. You can integrate transcript extraction directly into your applications. The API includes features like webhook notifications, batch processing, and custom formatting options.",
  },
  {
    question: "How do you handle privacy and data security?",
    answer:
      "We take privacy seriously. All data is encrypted in transit and at rest. We don't store video content, only the extracted transcripts. You can delete your data at any time. We're GDPR compliant and SOC 2 certified.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl">
            Frequently asked questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about our transcript extraction service.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* FAQ Accordion */}
          <div className="lg:col-span-2">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-background border border-border rounded-lg px-6"
                >
                  <AccordionTrigger className="text-left font-semibold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Contact Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 border-border/50">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-xl">
                    Still have questions?
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Can't find the answer you're looking for? Our support team
                    is here to help.
                  </p>
                </div>
                <div className="space-y-2">
                  <Button className="w-full" asChild>
                    <a href="/support">Contact Support</a>
                  </Button>
                  <Button variant="outline" className="w-full" asChild>
                    <a href="/discord">Join Discord Community</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
