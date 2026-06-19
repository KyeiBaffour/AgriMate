import { jsx } from "react/jsx-runtime";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const map = {
  open: "bg-sage/40 text-forest",
  offered: "bg-sun/30 text-warning-foreground",
  accepted: "bg-leaf/25 text-forest",
  in_transit: "bg-moss/15 text-moss",
  delivered: "bg-success/15 text-success",
  available: "bg-sage/40 text-forest",
  assigned: "bg-sun/30 text-warning-foreground",
  picked_up: "bg-moss/15 text-moss"
};
const label = {
  open: "Open",
  offered: "Offers in",
  accepted: "Accepted",
  in_transit: "In transit",
  delivered: "Delivered",
  available: "Available",
  assigned: "Assigned",
  picked_up: "Picked up"
};
function StatusPill({ status, className }) {
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold",
        map[status] ?? "bg-muted text-muted-foreground",
        className
      ),
      children: label[status] ?? status
    }
  );
}
export {
  StatusPill as S
};
