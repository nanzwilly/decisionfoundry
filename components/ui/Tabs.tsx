"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface Tab {
  label: string;
  value: string;
}

interface TabsProps {
  tabs: Tab[];
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export function Tabs({ tabs, defaultValue, onChange, className }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultValue || tabs[0]?.value);

  const handleTabClick = (value: string) => {
    setActiveTab(value);
    onChange?.(value);
  };

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => handleTabClick(tab.value)}
          className={cn(
            "rounded-full px-5 py-2 text-sm font-medium transition-colors",
            activeTab === tab.value
              ? "bg-primary-blue text-white"
              : "bg-light-bg text-text-secondary hover:bg-primary-blue/10 hover:text-primary-blue"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
