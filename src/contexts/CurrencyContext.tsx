import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type CurrencyCode = "INR" | "USD" | "AED" | "GBP" | "CAD" | "CNY" | "JPY" | "EUR" | "AUD" | "SGD" | "CHF" | "NZD" | "ZAR" | "BRL" | "MXN" | "KRW" | "THB" | "MYR" | "PHP" | "IDR";

export interface CurrencyInfo {
  code: CurrencyCode;
  name: string;
  symbol: string;
  flag: string;
  rate: number; // Rate relative to INR (1 INR = X currency)
}

export const currencies: CurrencyInfo[] = [
  // Quick access countries
  { code: "INR", name: "India", symbol: "₹", flag: "🇮🇳", rate: 1 },
  { code: "USD", name: "United States", symbol: "$", flag: "🇺🇸", rate: 0.012 },
  { code: "AED", name: "Dubai (UAE)", symbol: "د.إ", flag: "🇦🇪", rate: 0.044 },
  { code: "GBP", name: "United Kingdom", symbol: "£", flag: "🇬🇧", rate: 0.0095 },
  { code: "CAD", name: "Canada", symbol: "C$", flag: "🇨🇦", rate: 0.016 },
  { code: "CNY", name: "China", symbol: "¥", flag: "🇨🇳", rate: 0.086 },
  { code: "JPY", name: "Japan", symbol: "¥", flag: "🇯🇵", rate: 1.8 },
  // Additional currencies
  { code: "EUR", name: "Europe", symbol: "€", flag: "🇪🇺", rate: 0.011 },
  { code: "AUD", name: "Australia", symbol: "A$", flag: "🇦🇺", rate: 0.018 },
  { code: "SGD", name: "Singapore", symbol: "S$", flag: "🇸🇬", rate: 0.016 },
  { code: "CHF", name: "Switzerland", symbol: "CHF", flag: "🇨🇭", rate: 0.011 },
  { code: "NZD", name: "New Zealand", symbol: "NZ$", flag: "🇳🇿", rate: 0.02 },
  { code: "ZAR", name: "South Africa", symbol: "R", flag: "🇿🇦", rate: 0.22 },
  { code: "BRL", name: "Brazil", symbol: "R$", flag: "🇧🇷", rate: 0.069 },
  { code: "MXN", name: "Mexico", symbol: "MX$", flag: "🇲🇽", rate: 0.2 },
  { code: "KRW", name: "South Korea", symbol: "₩", flag: "🇰🇷", rate: 16.3 },
  { code: "THB", name: "Thailand", symbol: "฿", flag: "🇹🇭", rate: 0.41 },
  { code: "MYR", name: "Malaysia", symbol: "RM", flag: "🇲🇾", rate: 0.053 },
  { code: "PHP", name: "Philippines", symbol: "₱", flag: "🇵🇭", rate: 0.67 },
  { code: "IDR", name: "Indonesia", symbol: "Rp", flag: "🇮🇩", rate: 188 },
];

export const quickAccessCurrencies: CurrencyCode[] = ["USD", "AED", "GBP", "CAD", "CNY", "JPY"];

interface CurrencyContextType {
  currency: CurrencyInfo;
  setCurrency: (currency: CurrencyInfo) => void;
  formatPrice: (priceInINR: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

// Map country codes to currency codes for geolocation
const countryToCurrency: Record<string, CurrencyCode> = {
  IN: "INR",
  US: "USD",
  AE: "AED",
  GB: "GBP",
  CA: "CAD",
  CN: "CNY",
  JP: "JPY",
  EU: "EUR",
  DE: "EUR",
  FR: "EUR",
  IT: "EUR",
  ES: "EUR",
  AU: "AUD",
  SG: "SGD",
  CH: "CHF",
  NZ: "NZD",
  ZA: "ZAR",
  BR: "BRL",
  MX: "MXN",
  KR: "KRW",
  TH: "THB",
  MY: "MYR",
  PH: "PHP",
  ID: "IDR",
};

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyInfo>(currencies[0]); // Default to INR

  useEffect(() => {
    // Try to detect user's location
    const detectLocation = async () => {
      try {
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();
        const countryCode = data.country_code;
        const currencyCode = countryToCurrency[countryCode];
        
        if (currencyCode) {
          const detectedCurrency = currencies.find(c => c.code === currencyCode);
          if (detectedCurrency) {
            setCurrency(detectedCurrency);
          }
        }
      } catch (error) {
        console.log("Could not detect location, using default currency");
      }
    };

    detectLocation();
  }, []);

  const formatPrice = (priceInINR: number): string => {
    const convertedPrice = priceInINR * currency.rate;
    
    // Format based on currency
    if (currency.code === "JPY" || currency.code === "KRW") {
      return `${currency.symbol}${Math.round(convertedPrice).toLocaleString()}`;
    }
    
    if (currency.code === "IDR") {
      return `${currency.symbol}${Math.round(convertedPrice).toLocaleString()}`;
    }
    
    return `${currency.symbol}${convertedPrice.toLocaleString(undefined, { 
      minimumFractionDigits: 0, 
      maximumFractionDigits: 0 
    })}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
