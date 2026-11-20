import Link from "next/link";
import type { ComponentProps, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

// A capsule announcement: an optional tag, a single-line title and a trailing mark.
// `themed` is a data attribute rather than React context, so this stays a Server
// Component; the tag reads it from CSS (`.announcement[data-themed]`).

type AnnouncementBaseProps = {
  /** Softer border and a translucent tag, for use on a tinted surface. */
  themed?: boolean;
};

export type AnnouncementProps = AnnouncementBaseProps &
  (
    | ({ href: ComponentProps<typeof Link>["href"] } & Omit<ComponentProps<typeof Link>, "href">)
    | ({ href?: undefined } & HTMLAttributes<HTMLDivElement>)
  );

export const Announcement = ({ themed = false, className, ...props }: AnnouncementProps) => {
  const shared = {
    className: cn("announcement", className),
    "data-themed": themed || undefined,
  };
  if (props.href !== undefined) {
    return <Link {...shared} {...props} />;
  }
  return <div {...shared} {...(props as HTMLAttributes<HTMLDivElement>)} />;
};

export type AnnouncementTagProps = HTMLAttributes<HTMLSpanElement>;

export const AnnouncementTag = ({ className, ...props }: AnnouncementTagProps) => (
  <span className={cn("announcement__tag", className)} {...props} />
);

export type AnnouncementTitleProps = HTMLAttributes<HTMLSpanElement>;

/** The full text stays in the DOM; it is only cut visually, with an ellipsis. */
export const AnnouncementTitle = ({ className, children, ...props }: AnnouncementTitleProps) => (
  <span className={cn("announcement__title", className)} {...props}>
    <span>{children}</span>
  </span>
);
