import React from "react";

// Renders chemical symbols with correct superscript charges and subscripts,
// e.g. <Chem>Na^+</Chem>, <Chem>Cl^-</Chem>, <Chem>Cl_2</Chem>.
// Uses a true minus sign (U+2212), never a hyphen.
export const Chem: React.FC<{ children: string }> = ({ children }) => {
  const parts = children.split(/(\^[+-]\d*|_\d+)/g).filter(Boolean);
  return (
    <span>
      {parts.map((p, i) => {
        if (p.startsWith("^")) {
          const txt = p.slice(1).replace("-", "−");
          return (
            <sup key={i} style={{ fontSize: "0.6em", verticalAlign: "0.75em", lineHeight: 0 }}>
              {txt}
            </sup>
          );
        }
        if (p.startsWith("_")) {
          return (
            <sub key={i} style={{ fontSize: "0.6em", verticalAlign: "-0.25em", lineHeight: 0 }}>
              {p.slice(1)}
            </sub>
          );
        }
        return <React.Fragment key={i}>{p}</React.Fragment>;
      })}
    </span>
  );
};
