import { ShieldCheck, PencilRuler, FileText, ClipboardList, SearchCheck, Flame, Building2, Scale } from "lucide-react";
const map = { ShieldCheck, PencilRuler, FileText, ClipboardList, SearchCheck, Flame, Building2, Scale };
export default function Icon({ name, ...props }) {
  const C = map[name];
  return C ? <C {...props} /> : null;
}
