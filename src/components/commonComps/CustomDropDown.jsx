import { ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { useRef } from "react";

function CustomDropDown({
  options = [],
  selectedValue,
  setSelectedRange,
  placeholder = "Select...",
  accent={border:"border-emerald-500", bg:"bg-emerald-500/10", text:"text-emerald-400"}
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className={`flex items-center bg-white/5 text-gray-100 rounded-full px-4 py-2 border border-white/10 hover:${accent.border}/30 font-medium text-xs transition`}
        onClick={() => setOpen(!open)}
      >
        {selectedValue || placeholder}
        <ChevronDown
          size={13}
          className={`text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className={`absolute mt-2 -right-4 w-36 p-2 bg-white/[0.03] backdrop-blur-sm border ${accent.border}/15 rounded-xl overflow-hidden z-50 shadow-xl`}>
          {options.map((option, index) => (
            <button
              key={index}
              className={`w-full rounded-xl text-left px-4 py-2 mt-1 text-xs font-medium transition ${selectedValue === option ? `${accent.text} ${accent.bg}` : "text-gray-300 hover:text-gray-100 hover:bg-white/10"}`}
              onClick={() => {
                setSelectedRange(option);
                setOpen(false);
              }}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default CustomDropDown;
