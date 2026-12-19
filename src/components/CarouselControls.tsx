import { ArrowLeft, ArrowRight } from 'lucide-react'

export const carouselFrameClass = 'relative -mx-4 px-11 sm:-mx-6 sm:px-14 lg:-mx-12 lg:px-16'

const controlClass = 'absolute top-1/2 -translate-y-1/2 grid size-10 sm:size-11 cursor-pointer place-items-center rounded-full border border-[var(--surface-divider)] bg-white text-foreground hover:bg-[var(--surface-tint)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]'

type Props = {
  itemName: string
  controls: string
  onMove: (direction: -1 | 1) => void
}

export default function CarouselControls({ itemName, controls, onMove }: Props) {
  return (
    <>
      <button type="button" className={`${controlClass} left-0`} aria-label={`Previous ${itemName}`}
        aria-controls={controls} onClick={() => onMove(-1)}>
        <ArrowLeft size={20} aria-hidden="true" />
      </button>
      <button type="button" className={`${controlClass} right-0`} aria-label={`Next ${itemName}`}
        aria-controls={controls} onClick={() => onMove(1)}>
        <ArrowRight size={20} aria-hidden="true" />
      </button>
    </>
  )
}
