"use client";

import { quotes } from "@/lib/data";
import { Quote } from "lucide-react";
import { useState, useEffect } from "react";

export default function QuotesSection() {
  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <div>
            <Quote className="h-12 w-12 text-primary/30 mx-auto mb-6" />
            <blockquote className="text-2xl md:text-3xl font-serif font-medium text-foreground leading-relaxed mb-6">
              {`"${quote.text}"`}
            </blockquote>
            <cite className="text-lg text-foreground font-medium not-italic">
              - {quote.author}
            </cite>
          </div>
        </div>
      </div>
    </section>
  );
}