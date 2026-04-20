import React, { useState } from "react";
import "./nav.css";

const navData = [
  {
    label: "abhisheknnnnnn",
    children: [
      {
        label: "ramya",
        children: [
          {
            label: "rathnababu",
            children: [{ label: "rajummmmm" }],
          },
        ],
      },
      {
        label: "radhika",
        children: [
          { label: "ravi",
            children:[
              {
               label:"ravi 1"

        }
         
        ], }, ],
      },
      { label: "potti" },
    ],
  },
  {
    label: "Legal Module",
    children: ["Notaries", "Partnership", "Societies"],
  },
];

// Recursive component with toggle
const NavItem = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  const hasChildren = item.children && item.children.length > 0;

  return (
    <li>
      <span
        onClick={() => setIsOpen(!isOpen)}
        style={{ cursor: hasChildren ? "pointer" : "default", fontWeight: hasChildren ? "bold" : "normal" }}
      >
        {item.label}
      </span>

      {hasChildren && isOpen && (
        <ul style={{ paddingLeft: "20px" }}>
          {item.children.map((child, index) => {
            const childItem = typeof child === "string" ? { label: child } : child;
            return <NavItem key={index} item={childItem} />;
          })}
        </ul>
      )}
    </li>
  )
};

export default function Navbar() {
  return (
    <nav className="tree-nav">
     <div className="cards">
height fixed 400px → extra content height cut avvachu, unless height:auto or overflow:autoheight fixed 400px → extra content height cut avvachu, unless height:auto or overflow:autoheight fixed 400px → extra content height cut avvachu, unless height:auto or overflow:autoheight fixed 400px → extra content height cut avvachu, unless height:auto or overflow:autoheight fixed 400px → extra content height cut avvachu, unless height:auto or overflow:autoheight fixed 400px → extra content height cut avvachu, unless height:auto or overflow:autoheight fixed 400px → extra content height cut avvachu, unless height:auto or overflow:autovvvvvheight fixed 400px → extra content height cut avvachu, unless height:auto or overflow:autoheight fixed 400px → extra content height cut avvachu, unless height:auto or overflow:auto
     </div>
    </nav>
  );
}