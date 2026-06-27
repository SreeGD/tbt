export const COLOR_MAP: Record<string, {
  bg: string
  bgLight: string
  bgHover: string
  text: string
  textDark: string
  border: string
  ring: string
  from: string
  to: string
}> = {
  blue:    { bg: 'bg-blue-500',    bgLight: 'bg-blue-50',    bgHover: 'hover:bg-blue-600',    text: 'text-blue-500',    textDark: 'text-blue-700',    border: 'border-blue-500',    ring: 'ring-blue-500',    from: 'from-blue-500',    to: 'to-blue-600' },
  red:     { bg: 'bg-red-500',     bgLight: 'bg-red-50',     bgHover: 'hover:bg-red-600',     text: 'text-red-500',     textDark: 'text-red-700',     border: 'border-red-500',     ring: 'ring-red-500',     from: 'from-red-500',     to: 'to-red-600' },
  emerald: { bg: 'bg-emerald-500', bgLight: 'bg-emerald-50', bgHover: 'hover:bg-emerald-600', text: 'text-emerald-500', textDark: 'text-emerald-700', border: 'border-emerald-500', ring: 'ring-emerald-500', from: 'from-emerald-500', to: 'to-emerald-600' },
  purple:  { bg: 'bg-purple-500',  bgLight: 'bg-purple-50',  bgHover: 'hover:bg-purple-600',  text: 'text-purple-500',  textDark: 'text-purple-700',  border: 'border-purple-500',  ring: 'ring-purple-500',  from: 'from-purple-500',  to: 'to-purple-600' },
  orange:  { bg: 'bg-orange-500',  bgLight: 'bg-orange-50',  bgHover: 'hover:bg-orange-600',  text: 'text-orange-500',  textDark: 'text-orange-700',  border: 'border-orange-500',  ring: 'ring-orange-500',  from: 'from-orange-500',  to: 'to-orange-600' },
  lime:    { bg: 'bg-lime-500',    bgLight: 'bg-lime-50',    bgHover: 'hover:bg-lime-600',    text: 'text-lime-500',    textDark: 'text-lime-700',    border: 'border-lime-500',    ring: 'ring-lime-500',    from: 'from-lime-500',    to: 'to-lime-600' },
  teal:    { bg: 'bg-teal-500',    bgLight: 'bg-teal-50',    bgHover: 'hover:bg-teal-600',    text: 'text-teal-500',    textDark: 'text-teal-700',    border: 'border-teal-500',    ring: 'ring-teal-500',    from: 'from-teal-500',    to: 'to-teal-600' },
  indigo:  { bg: 'bg-indigo-500',  bgLight: 'bg-indigo-50',  bgHover: 'hover:bg-indigo-600',  text: 'text-indigo-500',  textDark: 'text-indigo-700',  border: 'border-indigo-500',  ring: 'ring-indigo-500',  from: 'from-indigo-500',  to: 'to-indigo-600' },
  pink:    { bg: 'bg-pink-500',    bgLight: 'bg-pink-50',    bgHover: 'hover:bg-pink-600',    text: 'text-pink-500',    textDark: 'text-pink-700',    border: 'border-pink-500',    ring: 'ring-pink-500',    from: 'from-pink-500',    to: 'to-pink-600' },
  amber:   { bg: 'bg-amber-500',   bgLight: 'bg-amber-50',   bgHover: 'hover:bg-amber-600',   text: 'text-amber-500',   textDark: 'text-amber-700',   border: 'border-amber-500',   ring: 'ring-amber-500',   from: 'from-amber-500',   to: 'to-amber-600' },
  cyan:    { bg: 'bg-cyan-500',    bgLight: 'bg-cyan-50',    bgHover: 'hover:bg-cyan-600',    text: 'text-cyan-500',    textDark: 'text-cyan-700',    border: 'border-cyan-500',    ring: 'ring-cyan-500',    from: 'from-cyan-500',    to: 'to-cyan-600' },
  rose:    { bg: 'bg-rose-500',    bgLight: 'bg-rose-50',    bgHover: 'hover:bg-rose-600',    text: 'text-rose-500',    textDark: 'text-rose-700',    border: 'border-rose-500',    ring: 'ring-rose-500',    from: 'from-rose-500',    to: 'to-rose-600' },
}

export function getColors(color: string) {
  return COLOR_MAP[color] ?? COLOR_MAP.blue
}
