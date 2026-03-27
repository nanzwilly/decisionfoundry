import Image from "next/image";
import Link from "next/link";
import type { NavItem } from "@/data/navigation";

interface MegaMenuProps {
  item: NavItem;
}

export function MegaMenu({ item }: MegaMenuProps) {
  // Multi-column mega menu for Services
  if (item.children) {
    return (
      <div className="flex justify-center animate-slide-down">
        <div className="rounded-xl border border-border bg-white shadow-xl p-6 w-full max-w-7xl mx-4">
          <div className="grid grid-cols-5 gap-x-6">
            {item.children.map((group) => (
              <div key={group.groupLabel}>
                {group.href ? (
                  <Link href={group.href} className="mb-3 block text-xs font-bold uppercase tracking-wider text-primary-blue hover:underline">
                    {group.groupLabel}
                  </Link>
                ) : (
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-primary-blue">
                    {group.groupLabel}
                  </h3>
                )}
                <ul className="space-y-0.5">
                  {group.items.map((subItem) => (
                    <li key={subItem.href}>
                      <Link
                        href={subItem.href}
                        className="block rounded-md px-2 py-1.5 text-sm text-dark-gray transition-colors hover:bg-light-bg hover:text-primary-blue"
                      >
                        {subItem.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Dropdown with optional featured content
  if (item.simpleChildren) {
    const hasFeatured = item.featured && item.featured.length > 0;

    return (
      <div className="absolute left-0 top-full pt-2 animate-slide-down">
        <div className="rounded-xl border border-border bg-white shadow-xl p-4 min-w-[240px]"
          style={hasFeatured ? { width: "580px" } : undefined}
        >
          {hasFeatured ? (
            <div className="flex gap-6">
              {/* Left: menu links */}
              <div className="min-w-[180px]">
                <ul className="space-y-0.5">
                  {item.simpleChildren.map((subItem) => (
                    <li key={subItem.href}>
                      <Link
                        href={subItem.href}
                        className="group block rounded-md px-3 py-2 transition-colors hover:bg-light-bg"
                        target={subItem.href.startsWith("http") ? "_blank" : undefined}
                        rel={subItem.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        <span className="text-sm font-medium text-dark-gray group-hover:text-primary-blue">
                          {subItem.label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: featured cards */}
              <div className="flex-1 border-l border-gray-100 pl-6">
                <h4 className="mb-3 text-[10px] font-bold uppercase tracking-widest text-text-light">
                  Featured Success Stories
                </h4>
                <div className="flex gap-4">
                  {item.featured!.map((card, i) => (
                    <Link
                      key={i}
                      href={card.href}
                      className="group block flex-1 overflow-hidden rounded-lg border border-gray-100 transition-shadow hover:shadow-md"
                    >
                      {card.thumbnail && (
                        <div className="relative aspect-[16/10] overflow-hidden bg-light-bg">
                          <Image
                            src={card.thumbnail}
                            alt={card.title}
                            fill
                            sizes="180px"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="p-3">
                        <p className="text-xs font-semibold text-dark-gray leading-snug line-clamp-2 group-hover:text-primary-blue transition-colors">
                          {card.title}
                        </p>
                        {card.description && (
                          <p className="mt-1 text-[11px] leading-relaxed text-text-light line-clamp-2">
                            {card.description}
                          </p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
                {item.featuredCta && (
                  <div className="mt-4 flex justify-center">
                    <Link
                      href={item.featuredCta.href}
                      className="inline-flex items-center gap-2 rounded-full bg-dark-gray px-5 py-2 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary-blue"
                    >
                      {item.featuredCta.label}
                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <ul className="space-y-0.5">
              {item.simpleChildren.map((subItem) => (
                <li key={subItem.href}>
                  <Link
                    href={subItem.href}
                    className="group block rounded-md px-4 py-2.5 transition-colors hover:bg-light-bg"
                    target={subItem.href.startsWith("http") ? "_blank" : undefined}
                    rel={subItem.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    <span className="text-sm font-medium text-dark-gray group-hover:text-primary-blue">
                      {subItem.label}
                    </span>
                    {subItem.description && (
                      <span className="block text-xs text-text-light mt-0.5">
                        {subItem.description}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    );
  }

  return null;
}
