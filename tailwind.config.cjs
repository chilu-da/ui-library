const colors = Object.fromEntries(
  "background foreground primary primary-foreground secondary secondary-foreground muted muted-foreground border input ring accent accent-foreground destructive destructive-foreground card card-foreground popover popover-foreground"
    .split(" ")
    .map((k) => [k, "hsl(var(--" + k + ") / <alpha-value>)"]),
);
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{jsx,tsx,ts}"],
  theme: {
    extend: {
      colors,
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
      },
      animation: {
        "accordion-down": "accordion-down .15s ease-out",
        "accordion-up": "accordion-up .15s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
