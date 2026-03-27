"use client";

import { useState } from "react";
import Link from "next/link";
import { navigation } from "@/data/navigation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  onClose: () => void;
}

export function MobileNav({ onClose }: MobileNavProps) {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  return (
    <div className="lg:hidden border-t border-border bg-white animate-slide-down">
      <div className="max-h-[calc(100vh-80px)] overflow-y-auto px-4 py-4">
        {navigation.map((item) => (
          <div key={item.label} className="border-b border-border last:border-0">
            {item.href ? (
              <Link
                href={item.href}
                onClick={onClose}
                className="block py-3 text-base font-medium text-dark-gray hover:text-primary-blue"
              >
                {item.label}
              </Link>
            ) : (
              <>
                <button
                  onClick={() =>
                    setExpandedItem(expandedItem === item.label ? null : item.label)
                  }
                  className="flex w-full items-center justify-between py-3 text-base font-medium text-dark-gray"
                >
                  {item.label}
                  <svg
                    className={cn(
                      "h-5 w-5 text-text-light transition-transform",
                      expandedItem === item.label && "rotate-180"
                    )}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {expandedItem === item.label && (
                  <div className="pb-3 pl-4">
                    {/* Groups (Services) */}
                    {item.children?.map((group) => (
                      <div key={group.groupLabel} className="mb-2">
                        <button
                          onClick={() =>
                            setExpandedGroup(
                              expandedGroup === group.groupLabel ? null : group.groupLabel
                            )
                          }
                          className="flex w-full items-center justify-between py-2 text-xs font-bold uppercase tracking-wider text-primary-blue"
                        >
                          {group.groupLabel}
                          <svg
                            className={cn(
                              "h-4 w-4 transition-transform",
                              expandedGroup === group.groupLabel && "rotate-180"
                            )}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        {expandedGroup === group.groupLabel && (
                          <div className="pl-3">
                            {group.items.map((subItem) => (
                              <Link
                                key={subItem.href}
                                href={subItem.href}
                                onClick={onClose}
                                className="block py-2 text-sm text-text-secondary hover:text-primary-blue"
                              >
                                {subItem.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Simple items */}
                    {item.simpleChildren?.map((subItem) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        onClick={onClose}
                        className="block py-2 text-sm text-text-secondary hover:text-primary-blue"
                        target={subItem.href.startsWith("http") ? "_blank" : undefined}
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}

        <div className="mt-4 pb-4">
          <Button href="/book-a-consultation/" className="w-full" onClick={onClose}>
            Book a Consultation
          </Button>
        </div>
      </div>
    </div>
  );
}
