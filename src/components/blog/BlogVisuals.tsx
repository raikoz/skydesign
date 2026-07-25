import { useRef, useEffect } from "react";
import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface BentoCardProps {
    title: string;
    className?: string;
    icon?: LucideIcon;
    children?: React.ReactNode;
    description?: string;
    href?: string;
    cta?: string;
}

export const BentoGrid = ({
    className,
    children,
}: {
    className?: string;
    children?: React.ReactNode;
}) => {
    return (
        <div
            className={cn(
                "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto my-12",
                className
            )}
        >
            {children}
        </div>
    );
};

export const BentoCard = ({
    title,
    className,
    icon: Icon,
    children,
    description,
    href,
    cta,
}: BentoCardProps) => {
    return (
        <div
            className={cn(
                "row-span-1 rounded-xl group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none p-4 dark:bg-black dark:border-white/[0.2] bg-white border border-transparent justify-between flex flex-col space-y-4",
                className
            )}
        >
            <div className="group-hover/bento:translate-x-2 transition duration-200">
                {Icon && <Icon className="h-4 w-4 text-neutral-500 mb-2" />}
                <div className="font-sans font-bold text-neutral-600 dark:text-neutral-200 mb-2 mt-2">
                    {title}
                </div>
                <div className="font-sans font-normal text-neutral-600 text-xs dark:text-neutral-300">
                    {description}
                </div>
            </div>
            {children}
        </div>
    );
};

export const VisualCard = ({ className, children, title, subtitle }: any) => {
    return (
        <div className={cn("relative overflow-hidden rounded-xl bg-card border border-border/50 group h-full", className)}>
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="p-6 relative z-10 h-full flex flex-col">
                {children}
                <div className="mt-auto pt-6">
                    <h4 className="font-bold text-lg mb-1">{title}</h4>
                    <p className="text-sm text-muted-foreground">{subtitle}</p>
                </div>
            </div>
        </div>
    );
};

export const QuoteBlock = ({ text, author }: { text: string; author: string }) => (
    <blockquote className="border-l-4 border-primary pl-6 py-2 my-8 italic text-xl md:text-2xl font-serif text-muted-foreground bg-primary/5 rounded-r-lg">
        "{text}"
        <footer className="text-sm mt-4 font-sans font-semibold not-italic text-primary">— {author}</footer>
    </blockquote>
);

export const ComparisonTable = ({ headers, rows }: { headers: string[], rows: string[][] }) => (
    <div className="overflow-x-auto my-12 rounded-lg border border-border">
        <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                    {headers.map((h, i) => <th key={i} className="px-6 py-4 font-medium uppercase tracking-wider">{h}</th>)}
                </tr>
            </thead>
            <tbody className="divide-y divide-border">
                {rows.map((row, i) => (
                    <tr key={i} className="hover:bg-muted/30 transition-colors">
                        {row.map((cell, j) => <td key={j} className="px-6 py-4">{cell}</td>)}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);
