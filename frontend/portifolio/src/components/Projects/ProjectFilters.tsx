import { motion } from "framer-motion";
import { FiGrid, FiMonitor, FiSmartphone } from "react-icons/fi";

interface ProjectFiltersProps {
  filter: string;
  setFilter: (filter: string) => void;
}

const FILTERS = [
  { id: "All", label: "Todos", icon: FiGrid },
  { id: "WEB", label: "Web", icon: FiMonitor },
  { id: "MOBILE", label: "Mobile", icon: FiSmartphone },
  { id: "DESKTOP", label: "Desktop", icon: FiMonitor }
];

export const ProjectFilters = ({ filter, setFilter }: ProjectFiltersProps) => {
  return (
    <div className="my-10 flex justify-center items-center gap-4 flex-wrap">
      {FILTERS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => setFilter(id)}
          className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium transition-all sm:px-6 sm:py-3 sm:text-sm ${
            filter === id
              ? "bg-primary text-slate-950 shadow-lg shadow-primary/20 scale-105"
              : "border border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500 hover:text-slate-200"
          }`}
        >
          <Icon className="w-4 h-4" />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
};
