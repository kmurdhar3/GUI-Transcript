import { Badge } from "@/components/ui/badge";

export function About() {
  const partners = [
    { name: "OpenAI", logo: "🤖" },
    { name: "Google Cloud", logo: "☁️" },
    { name: "AWS", logo: "🔶" },
    { name: "Vercel", logo: "▲" },
  ];

  return (
    <section className="py-16 md:py-24 border-y border-border bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          {/* Mission Statement */}
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            We're on a mission to make video content accessible and searchable
            for everyone. Our AI-powered platform processes millions of
            transcripts monthly, helping creators, researchers, and businesses
            unlock the value hidden in video content.
          </p>

          {/* Powered By */}
          <div className="space-y-4">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Powered By
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {partners.map((partner) => (
                <Badge
                  key={partner.name}
                  variant="outline"
                  className="px-4 py-2 text-base font-medium hover:bg-accent/50 transition-colors"
                >
                  <span className="mr-2 text-xl">{partner.logo}</span>
                  {partner.name}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
