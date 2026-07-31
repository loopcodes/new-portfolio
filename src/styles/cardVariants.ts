import { cva } from "class-variance-authority";

export const cardVariants = cva(
  [
    "rounded-2xl",
    "border",
    "transition-all",
    "duration-300",
  ],
  {
    variants: {
      variant: {
        default:
          "border-zinc-800 bg-zinc-900/50",

        elevated:
          "border-zinc-800 bg-zinc-900 shadow-lg shadow-black/20",

        outline:
          "border-zinc-700 bg-transparent",

        ghost:
          "border-transparent bg-transparent",
      },

      padding: {
        none: "p-0",

        sm: "p-4",

        md: "p-6",

        lg: "p-8",
      },

      hover: {
        true:
          "hover:-translate-y-1 hover:border-zinc-700",

        false: "",
      },
    },

    defaultVariants: {
      variant: "default",
      padding: "md",
      hover: false,
    },
  },
);