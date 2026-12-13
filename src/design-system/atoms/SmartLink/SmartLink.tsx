import Link from "next/link";
import { href, type Locale, type RouteId } from "@/i18n/routes";
import { Arrow } from "@/design-system/atoms/Arrow/Arrow";
import { buttonClass, type ButtonVariant } from "@/design-system/atoms/Button/Button";

/* Every internal href on the site resolves through the route map. No
   component writes a literal path, which is what keeps the translated slugs
   from drifting between nav, footer, hreflang and the sitemap. */
export function SmartLink({
  routeId, locale, children, variant = "text", withArrow = false, id, hash, query, className,
}: {
  routeId: RouteId;
  locale: Locale;
  children: React.ReactNode;
  variant?: ButtonVariant;
  withArrow?: boolean;
  id?: string;
  hash?: string;
  /* Preselects a control on the destination, e.g. "t=progetto". */
  query?: string;
  className?: string;
}) {
  const target = href(routeId, locale) + (query ? `?${query}` : "") + (hash ? `#${hash}` : "");
  return (
    <Link
      id={id}
      href={target}
      className={[buttonClass(variant), className].filter(Boolean).join(" ")}
    >
      <span>{children}</span>
      {withArrow ? <Arrow /> : null}
    </Link>
  );
}
