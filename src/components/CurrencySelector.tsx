import { useState, useRef, useEffect } from "react";
import { ChevronDown, Search } from "lucide-react";
import { useCurrency, currencies, quickAccessCurrencies, CurrencyInfo } from "@/contexts/CurrencyContext";

const CurrencySelector = () => {
  const { currency, setCurrency } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const quickAccessList = currencies.filter(c => quickAccessCurrencies.includes(c.code));
  const otherCurrencies = currencies.filter(c => !quickAccessCurrencies.includes(c.code) && c.code !== "INR");

  const filteredQuickAccess = quickAccessList.filter(
    c => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
         c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredOthers = otherCurrencies.filter(
    c => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
         c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (selectedCurrency: CurrencyInfo) => {
    setCurrency(selectedCurrency);
    setIsOpen(false);
    setSearchQuery("");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors border border-border/50 rounded-full hover:border-primary/50 bg-background/50 backdrop-blur-sm"
      >
        <span className="text-base">{currency.flag}</span>
        <span className="hidden sm:inline">{currency.code}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-background border border-border rounded-xl shadow-xl z-50 overflow-hidden animate-fade-in">
          {/* Search input */}
          <div className="p-2 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search country..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm bg-muted/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          <div className="max-h-64 overflow-y-auto">
            {/* Default - India */}
            {!searchQuery && (
              <div className="p-1">
                <button
                  onClick={() => handleSelect(currencies[0])}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors ${
                    currency.code === "INR" 
                      ? "bg-primary/10 text-primary" 
                      : "hover:bg-muted"
                  }`}
                >
                  <span className="text-lg">🇮🇳</span>
                  <span className="flex-1 text-left">India</span>
                  <span className="text-muted-foreground">INR</span>
                </button>
              </div>
            )}

            {/* Quick Access */}
            {filteredQuickAccess.length > 0 && (
              <div className="p-1 border-t border-border">
                <p className="px-3 py-1 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Quick Access
                </p>
                {filteredQuickAccess.map((c) => (
                  <button
                    key={c.code}
                    onClick={() => handleSelect(c)}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors ${
                      currency.code === c.code 
                        ? "bg-primary/10 text-primary" 
                        : "hover:bg-muted"
                    }`}
                  >
                    <span className="text-lg">{c.flag}</span>
                    <span className="flex-1 text-left">{c.name}</span>
                    <span className="text-muted-foreground">{c.code}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Other Countries */}
            {filteredOthers.length > 0 && (
              <div className="p-1 border-t border-border">
                <p className="px-3 py-1 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  All Countries
                </p>
                {filteredOthers.map((c) => (
                  <button
                    key={c.code}
                    onClick={() => handleSelect(c)}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors ${
                      currency.code === c.code 
                        ? "bg-primary/10 text-primary" 
                        : "hover:bg-muted"
                    }`}
                  >
                    <span className="text-lg">{c.flag}</span>
                    <span className="flex-1 text-left">{c.name}</span>
                    <span className="text-muted-foreground">{c.code}</span>
                  </button>
                ))}
              </div>
            )}

            {filteredQuickAccess.length === 0 && filteredOthers.length === 0 && (
              <div className="p-4 text-center text-sm text-muted-foreground">
                No countries found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CurrencySelector;
