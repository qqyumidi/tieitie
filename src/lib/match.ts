import { manufacturers, templates } from "./seed";
import type { Design } from "./types";

/** Internal auto-match: user never picks a manufacturer. */
export function matchManufacturer(design: Design) {
  const template = templates.find((t) => t.id === design.templateId);
  const category = template?.category;

  const preferred =
    category === "card"
      ? ["mfr-paperatelier", "mfr-printlab", "mfr-inkforge"]
      : ["mfr-inkforge", "mfr-printlab", "mfr-paperatelier"];

  for (const id of preferred) {
    const m = manufacturers.find((x) => x.id === id);
    if (m) return m;
  }

  return manufacturers[0];
}

export const DEFAULT_MIN_ORDER = 50;
