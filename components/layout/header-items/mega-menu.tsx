import Link from "next/link"
import { ReactNode } from "react"

interface MegaMenuProps {
    sidebarTitle?: string
    sidebarItems?: { name: string; href: string }[]
    contentTitle?: string
    children: ReactNode
    viewAllHref?: string
    viewAllLabel?: string
    minWidth?: string
}

export function MegaMenu({
    sidebarTitle,
    sidebarItems,
    contentTitle,
    children,
    viewAllHref,
    viewAllLabel,
    minWidth = "900px"
}: MegaMenuProps) {
    return (
        <div className="mega-menu-container flex" style={{ minWidth }}>
            {/* Left Sidebar - Categories */}
            {sidebarItems && sidebarItems.length > 0 && (
                <div className="mega-menu-sidebar w-[220px]">
                    {sidebarTitle && (
                        <h3 className="mega-menu-section-title mb-3 px-4 text-white/60">
                            {sidebarTitle}
                        </h3>
                    )}
                    <ul className="space-y-0.5">
                        {sidebarItems.map((item) => (
                            <li key={item.name}>
                                <Link href={item.href} className="mega-menu-sidebar-link">
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Right Content */}
            <div className="flex-1 p-6 bg-popover text-popover-foreground">
                {contentTitle && (
                    <h3 className="mega-menu-section-title mb-4 text-foreground text-base">
                        {contentTitle}
                    </h3>
                )}

                {children}

                {/* View All Link */}
                {viewAllHref && viewAllLabel && (
                    <div className="mt-6 pt-4 border-t border-border">
                        <Link
                            href={viewAllHref}
                            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                        >
                            {viewAllLabel}
                        </Link>
                    </div>
                )}
            </div>
        </div>
    )
}
