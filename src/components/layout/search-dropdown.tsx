"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Search, X, ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { cn } from "@/lib/utils";

const HIGHLIGHT_CLASSES = [
  "ring-2",
  "ring-vintage-gold",
  "ring-offset-2",
  "ring-offset-background",
  "transition-all",
  "duration-300",
];

function findMatchingElements(query: string): HTMLElement[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [];

  const root = document.querySelector("main") ?? document.body;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      const tag = parent.tagName.toLowerCase();
      if (tag === "script" || tag === "style" || tag === "noscript") {
        return NodeFilter.FILTER_REJECT;
      }
      if (parent.closest("header")) return NodeFilter.FILTER_REJECT;
      const text = node.textContent?.toLowerCase() ?? "";
      if (!text.includes(trimmed)) return NodeFilter.FILTER_SKIP;
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  const seen = new Set<HTMLElement>();
  const matches: HTMLElement[] = [];

  let currentNode = walker.nextNode();
  while (currentNode) {
    const parent = currentNode.parentElement;
    if (parent) {
      const target =
        (parent.closest(
          "section, article, h1, h2, h3, h4, h5, h6, p, li, a, button"
        ) as HTMLElement | null) ?? parent;

      // Avoid selecting an entire huge section when a more specific child exists
      const element =
        target.tagName.toLowerCase() === "section" && parent !== target
          ? parent
          : target;

      if (!seen.has(element)) {
        seen.add(element);
        matches.push(element);
      }
    }
    currentNode = walker.nextNode();
  }

  return matches;
}

export function SearchDropdown() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [matchCount, setMatchCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const matchesRef = useRef<HTMLElement[]>([]);
  const highlightedRef = useRef<HTMLElement | null>(null);

  const clearHighlight = useCallback(() => {
    if (highlightedRef.current) {
      highlightedRef.current.classList.remove(...HIGHLIGHT_CLASSES);
      highlightedRef.current = null;
    }
  }, []);

  const focusMatch = useCallback(
    (index: number) => {
      const matches = matchesRef.current;
      if (matches.length === 0) {
        clearHighlight();
        return;
      }

      const safeIndex = ((index % matches.length) + matches.length) % matches.length;
      const target = matches[safeIndex];

      clearHighlight();
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.classList.add(...HIGHLIGHT_CLASSES);
      highlightedRef.current = target;
      setActiveIndex(safeIndex);
    },
    [clearHighlight]
  );

  // Run live search whenever the query changes
  useEffect(() => {
    if (!isOpen) return;

    const trimmed = query.trim();
    if (!trimmed) {
      matchesRef.current = [];
      setMatchCount(0);
      setActiveIndex(0);
      clearHighlight();
      return;
    }

    const matches = findMatchingElements(trimmed);
    matchesRef.current = matches;
    setMatchCount(matches.length);

    if (matches.length > 0) {
      focusMatch(0);
    } else {
      setActiveIndex(0);
      clearHighlight();
    }
  }, [query, isOpen, clearHighlight, focusMatch]);

  // Auto-focus input when opened, clear highlight when closed
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    } else {
      clearHighlight();
    }
  }, [isOpen, clearHighlight]);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && matchCount > 0) {
      event.preventDefault();
      if (event.shiftKey) {
        focusMatch(activeIndex - 1);
      } else {
        focusMatch(activeIndex + 1);
      }
    }
  };

  const handleClear = () => {
    setQuery("");
    matchesRef.current = [];
    setMatchCount(0);
    setActiveIndex(0);
    clearHighlight();
    inputRef.current?.focus();
  };

  return (
    <div ref={dropdownRef} className="relative inline-block text-left">
      {/* Search Icon Trigger Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          "relative h-10 w-10 text-charcoal hover:text-primary-red transition-all cursor-pointer border border-transparent focus:outline-none focus:border-border",
          isOpen && "text-primary-red bg-vintage-gold/10 border-border/80"
        )}
        aria-label={t.header.searchLabel}
        aria-expanded={isOpen}
      >
        <Search className="w-5 h-5 text-charcoal hover:text-primary-red transition-colors" />
      </Button>

      {/* Dropdown Menu matching Favorites & Cart dropdowns */}
      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-[320px] sm:w-[380px] bg-card border border-border shadow-2xl z-50 animate-in fade-in-0 zoom-in-95 duration-150 backdrop-blur-md overflow-hidden"
          role="dialog"
          aria-label={t.header.searchLabel}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#EFE6D5] border-b border-border/80">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rotate-45 bg-vintage-gold" />
              <h3 className="font-heading text-lg tracking-wider text-charcoal">
                {t.header.searchLabel}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 text-muted-foreground hover:text-charcoal cursor-pointer transition-colors"
              aria-label="Close search"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Search Input Body */}
          <div className="p-4 space-y-3">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3 pointer-events-none" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a word or letter to jump..."
                className="w-full h-10 pl-9 pr-8 text-sm font-sans bg-background border border-border text-charcoal placeholder:text-muted-foreground focus:outline-none focus:border-vintage-gold focus:ring-1 focus:ring-vintage-gold transition-colors"
                aria-label={t.header.searchLabel}
              />
              {query && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="absolute right-2.5 p-0.5 text-muted-foreground hover:text-charcoal cursor-pointer transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Match status & navigation */}
            {query.trim() && (
              <div className="flex items-center justify-between text-xs font-sans text-muted-foreground pt-0.5">
                <span>
                  {matchCount > 0
                    ? `Match ${activeIndex + 1} of ${matchCount}`
                    : "No matching section found"}
                </span>

                {matchCount > 1 && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => focusMatch(activeIndex - 1)}
                      className="p-1 border border-border bg-background hover:bg-vintage-gold/20 text-charcoal cursor-pointer transition-colors"
                      aria-label="Previous match"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => focusMatch(activeIndex + 1)}
                      className="p-1 border border-border bg-background hover:bg-vintage-gold/20 text-charcoal cursor-pointer transition-colors"
                      aria-label="Next match"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
