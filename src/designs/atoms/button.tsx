import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:bg-indigo-800",
        success:
          "bg-[#20C375] text-primary-foreground shadow hover:bg-[#20C375]/70 disabled:bg-neutral-300 disabled:text-neutral-500 disabled:cursor-not-allowed",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground text-[#222]",
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        gradient:
          "bg-gradient-to-r from-[#9147DC] to-[#FF732C] text-primary-foreground shadow",
        white: "bg-white text-black shadow",
        icon: "bg-transparent shadow-none p-0",
        "gradient-border":
          "relative bg-white text-transparent overflow-hidden bg-clip-text rounded-md bg-gradient-to-r from-[#9147DC] to-[#FF732C] before:absolute before:inset-0 before:z-1 before:rounded-md before:bg-gradient-to-r before:from-[#9147DC] before:to-[#FF732C] before:bg-clip-padding before:content-[''] after:absolute after:inset-0 after:z-2 after:rounded-md after:bg-white after:h-[96%] after:left-1/2 after:top-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[99%] after:bg-clip-padding after:content-[''] hover:after:opacity-100",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "size-12 shrink-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    const content =
      variant === "gradient-border" ? (
        <span className="relative z-3 bg-clip-text bg-gradient-to-r from-[#9147DC] to-[#FF732C] z-10">
          {children}
        </span>
      ) : (
        children
      );

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {content}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
