"use client";

import React, { forwardRef } from "react";
import Link, { LinkProps } from "next/link";
import { usePreloader } from "./PreloaderContext";
import { usePathname } from "next/navigation";

interface TransitionLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>, LinkProps {
    children: React.ReactNode;
    className?: string;
}

const TransitionLink = forwardRef<HTMLAnchorElement, TransitionLinkProps>(
    ({ href, children, className, ...props }, ref) => {
        const { navigateWithTransition, isExiting } = usePreloader();
        const pathname = usePathname();

        const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
            // Only trigger transition if it's an internal link and different from current page
            const hrefString = href.toString();
            const isInternal = hrefString.startsWith("/") || hrefString.startsWith(window.location.origin);
            const isDifferentPage = pathname !== hrefString;

            if (isInternal && isDifferentPage && !isExiting) {
                e.preventDefault();
                navigateWithTransition(hrefString);
            }
        };

        return (
            <Link
                href={href}
                className={className}
                onClick={handleClick}
                ref={ref}
                {...props}
            >
                {children}
            </Link>
        );
    }
);

TransitionLink.displayName = "TransitionLink";

export default TransitionLink;
