"use client";

import React, { createContext, useContext } from "react";

const LinkContext = createContext<React.ElementType>("a");

export interface LinkProviderProps {
  /** Router link to render for internal URLs, e.g. `next/link`. */
  component: React.ElementType;
  children?: React.ReactNode;
}

/**
 * Makes every link in the system use your router's link component, so internal
 * navigation stays client-side. Without it, links are plain `<a>` tags. Call it
 * from a client component.
 *
 *   <LinkProvider component={Link}>{children}</LinkProvider>
 */
export function LinkProvider({ component, children }: LinkProviderProps) {
  return <LinkContext.Provider value={component}>{children}</LinkContext.Provider>;
}

export interface SmartLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  /** Open in a new tab. */
  external?: boolean;
  innerRef?: React.Ref<HTMLAnchorElement>;
}

/**
 * Unstyled anchor used by every linking component. Renders the `LinkProvider`
 * component for internal URLs and a plain `<a>` for absolute or external ones.
 */
export function SmartLink({ href, external = false, innerRef, ...rest }: SmartLinkProps) {
  const Component = useContext(LinkContext);
  const Tag = external || /^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href) ? "a" : Component;
  return (
    <Tag
      ref={innerRef}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      {...rest}
    />
  );
}
