import { portfolioConfig } from "@/config/portfolio.config";
export default function TextRotator() {
  return (
    <div className="mt-5 space-y-3">
      <p className="font-rubik text-xl md:text-2xl">{portfolioConfig.title2}</p>
      <p className="text-base md:text-lg text-muted-foreground leading-relaxed">{portfolioConfig.description}</p>
      <p className="text-sm text-muted-foreground">{portfolioConfig.location}</p>
    </div>
  );
}
