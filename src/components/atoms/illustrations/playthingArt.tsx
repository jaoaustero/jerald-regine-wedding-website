import type { ReactNode } from 'react'

export type PlaythingKind = 'dripper' | 'filter' | 'lipstick' | 'pen' | 'pencil' | 'sticky' | 'tape' | 'bloom-pink' | 'bloom-lilac'

/** The drawing and spoken name of each little object, on a 100 x 100 canvas. */
export const PLAYTHING_ART: Record<PlaythingKind, { label: string; art: ReactNode }> = {
  dripper: {
    label: 'Coffee dripper',
    art: (
      <>
        <path d="M16 26 L84 26 L64 66 L36 66 Z" fill="#F7CDB0" />
        <ellipse cx="50" cy="26" rx="38" ry="6" fill="#FBE3D2" />
        <path d="M34 36 L42 62 M50 35 L50 63 M66 36 L58 62" />
        <path d="M79 36 C 98 36, 96 57, 71 52" />
        <ellipse cx="50" cy="70" rx="30" ry="5" fill="#FBE3D2" />
        <path d="M50 80 c -4 7 -4 11 0 11 c 4 0 4 -4 0 -11z" fill="#B98A63" />
      </>
    ),
  },
  filter: {
    label: 'Paper coffee filter',
    art: (
      <>
        <path d="M12 24 C 30 16, 70 16, 88 24 L 58 84 C 54 88, 46 88, 42 84 Z" fill="#FFFEFB" />
        <path d="M30 20 L46 85 M50 18 L50 87 M70 20 L54 85" strokeWidth="1.2" />
      </>
    ),
  },
  lipstick: {
    label: 'Lipstick',
    art: (
      <g transform="rotate(-18 50 50)">
        <path d="M38 56 h24 v36 h-24z" fill="#F6DE9C" />
        <path d="M41 42 h18 v14 h-18z" fill="#FFFEFB" />
        <path d="M43 42 V24 C 43 16, 52 11, 57 9 V42Z" fill="#B4536B" />
      </g>
    ),
  },
  pen: {
    label: 'Pen',
    art: (
      <g transform="rotate(35 50 50)">
        <path d="M44 8 h12 v30 h-12z" fill="#D9C9EE" />
        <path d="M56 12 h4 v20" />
        <path d="M44 38 h12 v38 h-12z" fill="#FFFEFB" />
        <path d="M44 76 L50 94 L56 76Z" fill="#2F3A33" />
      </g>
    ),
  },
  pencil: {
    label: 'Pencil',
    art: (
      <g transform="rotate(-30 50 50)">
        <path d="M44 8 h12 v9 h-12z" fill="#F2B8C6" />
        <path d="M44 17 h12 v57 h-12z" fill="#F6DE9C" />
        <path d="M44 74 L50 92 L56 74Z" fill="#FBE3D2" />
        <path d="M48 86 L50 92 L52 86Z" fill="#2F3A33" />
      </g>
    ),
  },
  sticky: {
    label: 'Sticky note',
    art: (
      <g transform="rotate(-6 50 50)">
        <path d="M16 16 H84 V66 L66 84 H16 Z" fill="#FBE9A0" />
        <path d="M84 66 H66 V84" fill="#F0D678" />
        <path d="M28 34 C 40 31, 56 37, 72 33 M28 48 C 42 45, 54 51, 70 47 M28 62 C 36 60, 44 64, 52 61" strokeWidth="1.5" />
      </g>
    ),
  },
  tape: {
    label: 'Roll of tape',
    art: (
      <>
        <circle cx="46" cy="50" r="32" fill="#F2B8C6" />
        <circle cx="46" cy="50" r="15" fill="#FCFAF6" />
        <path d="M70 71 L92 78 L89 84 L93 88 L66 80" fill="#F2B8C6" />
      </>
    ),
  },
  'bloom-pink': {
    label: 'Flower',
    art: <use href="#bloom" x="8" y="8" width="84" height="84" style={{ color: '#F2B8C6' }} />,
  },
  'bloom-lilac': {
    label: 'Lilac flower',
    art: <use href="#bloom" x="8" y="8" width="84" height="84" style={{ color: '#D9C9EE' }} />,
  },
}
