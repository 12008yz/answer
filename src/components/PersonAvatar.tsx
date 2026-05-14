type PersonAvatarSize = 'sm' | 'lg' | 'xl'

const sizeClass: Record<PersonAvatarSize, string> = {
  sm: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-lg',
  /** Figma photo: 80×80 */
  xl: 'h-20 w-20 text-[18px] leading-[22px]',
}

function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length >= 2) {
    const a = parts[0]?.[0]
    const b = parts[1]?.[0]
    if (a && b) return (a + b).toUpperCase()
  }
  const single = parts[0] ?? name
  return single.slice(0, 2).toUpperCase()
}

type PersonAvatarProps = {
  name: string
  size?: PersonAvatarSize
  className?: string
}

/** Avatar without external image — README `img.png` is a full mockup, not a portrait. */
export function PersonAvatar({ name, size = 'sm', className }: PersonAvatarProps) {
  const initials = initialsFromName(name)

  return (
    <div
      role="img"
      aria-label={name}
      className={`flex shrink-0 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-900 tabular-nums ${sizeClass[size]} ${className ?? ''}`}
    >
      {initials}
    </div>
  )
}
