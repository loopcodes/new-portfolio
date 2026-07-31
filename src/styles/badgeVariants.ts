import { cva } from "class-variance-authority";

export const badgeVariants = cva(
  [
    "inline-flex",
    "items-center",
    "justify-center",
    "rounded-full",
    "font-medium",
    "transition-colors",
    "select-none",
    "whitespace-nowrap",
  ],
  {
    variants: {
      variant: {
        default:
          "border border-zinc-800 bg-zinc-900 text-zinc-200",

        primary:
          "bg-green-500 text-black",

        outline:
          "border border-zinc-700 bg-transparent text-zinc-200",

        success:
          "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
      },

      size: {
        sm: "h-6 px-2.5 text-xs",

        md: "h-8 px-3 text-sm",

        lg: "h-10 px-4 text-base",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);