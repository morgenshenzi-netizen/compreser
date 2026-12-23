// A small Santa hat that sits on the top-left of the logo (sized in "em", so it scales with the logo)
export default function SantaHat() {
  return (
    <svg className="santa" viewBox="0 0 110 92" aria-hidden="true">
      {/* hat body + drooping tip */}
      <path d="M26 66 C22 40 34 16 62 11 C80 8 94 20 98 40 C100 50 100 60 100 66 Z" fill="#d7202b" />
      <path d="M30 40 C20 30 8 36 7 48 C12 43 20 43 29 49 Z" fill="#d7202b" />
      {/* shading */}
      <path d="M74 12 C92 20 98 42 100 66 L76 66 C78 46 77 28 74 12 Z" fill="#a9121c" opacity=".6" />
      <path d="M40 22 C48 14 58 12 66 12 C54 18 46 28 42 44 C38 38 37 30 40 22 Z" fill="#f0555e" opacity=".55" />
      {/* pom-pom */}
      <circle cx="9" cy="49" r="10" fill="#fff" />
      <circle cx="6" cy="46" r="4" fill="#eef2f7" />
      {/* fur brim */}
      <path d="M14 66 C14 58 22 56 34 57 L100 57 C110 58 112 68 106 76 C100 84 90 82 80 83 L30 83 C18 83 12 76 14 66 Z" fill="#fff" />
      <circle cx="24" cy="78" r="8" fill="#fff" /><circle cx="48" cy="82" r="8" fill="#fff" />
      <circle cx="72" cy="82" r="8" fill="#fff" /><circle cx="96" cy="76" r="8" fill="#fff" />
      <path d="M22 70 C40 74 70 74 98 68" stroke="#dfe6ef" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
