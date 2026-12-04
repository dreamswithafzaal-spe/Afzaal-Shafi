const logo = "https://assets.zyrosite.com/dJoZ0yBz0oTJa87E/afzaalshafi-logo-mxBXnXZEw5FqbQPv.svg";
import { cn } from "@/lib/utils";

/** Official Afzal Shafi wordmark. */
export function WingMark({ className }: { className?: string }) {
  return <img src={logo} alt="Afzal Shafi — The Dream Maker" className={cn("h-auto w-44", className)} />;
}

export function Wordmark({ className }: { className?: string }) {
  return <img src={logo} alt="Afzal Shafi — The Dream Maker" className={cn("h-auto w-44", className)} />;
}
