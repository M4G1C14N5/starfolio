/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

function getInitials(name: string): string {
  const clean = name.replace(/\(.*?\)/g, "").trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0] ?? ""}${words[1][0] ?? ""}`.toUpperCase();
}

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div
        aria-hidden="true"
        className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none flex items-center justify-center text-xs font-semibold text-muted-foreground select-none"
      >
        {getInitials(alt)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="size-8 md:size-10 p-0.5 border rounded-full shadow ring-2 ring-border bg-white overflow-hidden object-contain flex-none"
      onError={() => setImageError(true)}
    />
  );
}

export default function WorkSection() {
  return (
    <Accordion type="single" collapsible className="w-full grid gap-6">
      {DATA.work.map((work) => {
        const itemKey = `${work.company}-${work.title}`;
        const href: string = work.href;
        const isLinkedIn = href.includes("linkedin.com");
        return (
          <AccordionItem
            key={itemKey}
            value={itemKey}
            className="w-full border-b-0 grid gap-2"
          >
            <div className="flex items-start sm:items-center gap-x-3 w-full">
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${work.company}${isLinkedIn ? " on LinkedIn" : " website"}`}
                  className="flex-none rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <LogoImage src={work.logoUrl} alt={work.company} />
                </a>
              ) : (
                <LogoImage src={work.logoUrl} alt={work.company} />
              )}
              <div className="flex-1 min-w-0">
                <AccordionTrigger className="w-full hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg]:hidden">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-y-1 gap-x-3 w-full text-left">
                    <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
                      <div className="font-semibold leading-snug flex items-center gap-2">
                        <span>{work.company}</span>
                        <span className="relative inline-flex items-center w-3.5 h-3.5 shrink-0">
                          <ChevronRight
                            className={cn(
                              "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-300 ease-out",
                              "translate-x-0 opacity-0",
                              "group-hover:translate-x-1 group-hover:opacity-100",
                              "group-data-[state=open]:opacity-0 group-data-[state=open]:translate-x-0"
                            )}
                          />
                          <ChevronDown
                            className={cn(
                              "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                              "opacity-0 rotate-0",
                              "group-data-[state=open]:opacity-100 group-data-[state=open]:rotate-180"
                            )}
                          />
                        </span>
                      </div>
                      <div className="font-sans text-sm text-muted-foreground">
                        {work.title}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground sm:text-right flex-none">
                      <span>
                        {work.start} - {work.end ?? DATA.sections.work.presentLabel}
                      </span>
                    </div>
                  </div>
                </AccordionTrigger>
              </div>
            </div>
            <AccordionContent className="p-0 ml-11 md:ml-13 text-xs sm:text-sm text-muted-foreground space-y-2">
              <p>{work.description}</p>
              {href && (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground transition-colors"
                >
                  {isLinkedIn ? "LinkedIn" : "Website"}
                  <ArrowUpRight className="h-3 w-3" aria-hidden />
                </a>
              )}
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
