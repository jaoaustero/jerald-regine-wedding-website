import { BurgerIcon } from '../atoms/BurgerIcon'

/**
 * The "menu" button; its lines turn into a cross while the menu is open.
 */
export function MenuToggle({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      aria-label="Menu"
      aria-expanded={open}
      aria-controls="site-menu"
      onClick={onToggle}
      className={`burger flex min-h-[52px] items-center gap-1.5 border-0 bg-transparent py-0 pr-1 pl-3 ${open ? 'on' : ''}`}
    >
      <span className="font-hand text-2xl">menu</span>
      <BurgerIcon />
    </button>
  )
}
