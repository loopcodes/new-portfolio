import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center",
    "rounded-xl",
    "font-medium",
    "transition-all duration-200",
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-green-500",
    "focus-visible:ring-offset-2",
    "disabled:pointer-events-none",
    "disabled:opacity-50",
    "select-none",
    "cursor-pointer",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-blue-500 text-white hover:bg-blue-400",

        secondary:
          "border border-zinc-700 bg-transparent text-white hover:border-zinc-500 hover:bg-zinc-900",

        ghost:
          "bg-transparent text-white hover:bg-zinc-900",

        link:
          "bg-transparent text-blue-500 hover:text-blue-400 underline-offset-4 hover:underline",
      },

      size: {
        sm: "h-9 px-4 gap-2 text-sm",

        md: "h-11 px-6 gap-2 text-sm",

        lg: "h-12 px-8 gap-2 text-base",

        icon: "h-11 gap-2 w-11",
      },
    },

    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);