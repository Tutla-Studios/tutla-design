/**
 * TUTLA DESIGN SYSTEM — primary components
 *
 * Higher-level, composed components: primitives + animations, plus non-native
 * elements (rich text editor, colour picker, node graph, …). These build on
 * `../primitives` and expect `@tutla/design/styles` to be loaded.
 */

// Forms & editors
export { RichTextEditor, type RichTextEditorProps } from "./RichTextEditor";
export { DatePicker, type DatePickerProps } from "./DatePicker";
export { ColorPicker, type ColorPickerProps } from "./ColorPicker";
export { Accordion, AccordionItem, type AccordionProps, type AccordionItemProps, type AccordionItemData } from "./Accordion";

// Feedback & overlays
export { Message, type MessageProps, type MessageState } from "./Message";
export { Tooltip, type TooltipProps, type TooltipSide, type TooltipState } from "./Tooltip";
export { ContextMenu, MenuItems, type ContextMenuProps, type ContextMenuItem, type MenuItemsProps } from "./ContextMenu";
export { DropdownMenu, type DropdownMenuProps } from "./DropdownMenu";
export { EmptyState, type EmptyStateProps } from "./EmptyState";

// Data & display
export { Table, type TableProps, type TableColumn } from "./Table";
export { Terminal, type TerminalProps } from "./Terminal";
export { CredRow, type CredRowProps } from "./CredRow";
export { CategoryBar, type CategoryBarProps } from "./CategoryBar";
export { StatCard, type StatCardProps } from "./StatCard";

// Cards
export { FeatureCard, type FeatureCardProps } from "./FeatureCard";
export { FeatureRow, type FeatureRowProps } from "./FeatureRow";
export { ProjectCard, type ProjectCardProps } from "./ProjectCard";

// Navigation
export { Tabs, type TabsProps, type TabItem } from "./Tabs";
export { Pagination, type PaginationProps } from "./Pagination";
export { Breadcrumbs, type BreadcrumbsProps, type BreadcrumbItem } from "./Breadcrumbs";
export { Sidebar, type SidebarProps, type SidebarItem } from "./Sidebar";

// Layout
export { PageHeader, type PageHeaderProps } from "./PageHeader";
export { Footer, type FooterProps } from "./Footer";
export {
  TutlaFooter, tutlaFooterColumns, TUTLA_FOOTER_SOCIAL,
  type TutlaFooterProps, type FooterColumn, type FooterSocial,
} from "./TutlaFooter";
export { Navbar, type NavbarProps, type NavLink, type SocialLink } from "./Navbar";
export { CTABanner, type CTABannerProps } from "./CTABanner";

// Node graph
export * from "./nodes";
