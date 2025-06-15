
import { Check, X } from "lucide-react";

const REQUIREMENTS = [
  { cat: "Parts as modular components", items: [
      { name: "Pot", ok: true }, { name: "Pipe", ok: true }, { name: "Dripper", ok: true }, { name: "Ground", ok: true }
    ]},
  { cat: "Camera Views & Controls", items: [
    { name: "ISO", ok: true },
    { name: "TOP", ok: true },
    { name: "SIDE", ok: true },
    { name: "FRONT", ok: true },
    { name: "Reset button", ok: true },
    { name: "Limited motion per view", ok: true },
  ]},
  { cat: "User Interaction", items: [
    { name: "Hover highlight", ok: true },
    { name: "Part tooltip with name", ok: true },
  ]},
  { cat: "Materials & Rendering", items: [
    { name: "Simple shapes (box/cylinder/plane)", ok: true },
    { name: "Soft lighting", ok: true },
    { name: "Pastel colors", ok: true },
    { name: "No textures/heavy models", ok: true },
  ]},
  { cat: "UI", items: [
    { name: "Wide desktop layout", ok: true },
    { name: "Button bar", ok: true },
    { name: "Requirements check table", ok: true },
  ]}
];

const RequirementsTable = () => (
  <div className="bg-card rounded-lg border shadow px-6 py-6 mb-4">
    <h3 className="text-2xl font-bold mb-3">Requirements</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {REQUIREMENTS.map(({ cat, items }) => (
        <div key={cat}>
          <h4 className="font-semibold text-lg mb-1">{cat}</h4>
          <ul>
            {items.map(({ name, ok }) => (
              <li key={name} className="flex items-center gap-2 text-base">
                {ok ? (
                  <Check className="w-5 h-5 text-green-500" />
                ) : (
                  <X className="w-5 h-5 text-red-500" />
                )}
                <span className={ok ? "" : "line-through text-gray-400"}>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
);

export default RequirementsTable;
