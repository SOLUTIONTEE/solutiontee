import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "amber" | "navy" | "outline-navy" | "outline-white";

const variantClasses: Record<Variant, string> = {
  amber:
    "bg-amber text-navy hover:bg-amber/90 focus-visible:outline-navy",
  navy: "bg-navy text-white hover:bg-navy-light",
  "outline-navy":
    "border border-navy text-navy hover:bg-navy hover:text-white",
  "outline-white":
    "border border-white text-white hover:bg-white hover:text-navy",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 font-medium text-sm sm:text-base transition-colors duration-150 whitespace-nowrap";

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps & {
  href: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export default function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "navy", className = "", children, ...rest } = props;
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (props.href) {
    const { href, ...anchorRest } = rest as ButtonAsLink;
    return (
      <Link href={href} className={classes} {...anchorRest}>
        {children}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
