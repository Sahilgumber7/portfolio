"use client";
import { useTheme } from "next-themes";
import { MoonIcon, SunIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  return (
    <Button variant="ghost" size="icon" aria-label="Toggle color theme" title="Toggle color theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="shrink-0 rounded-xl h-11 w-11">
      <SunIcon aria-hidden="true" className="hidden dark:block h-5 w-5" />
      <MoonIcon aria-hidden="true" className="dark:hidden h-5 w-5" />
    </Button>
  );
}
