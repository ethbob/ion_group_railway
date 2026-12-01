type MarkName = "light-shadow" | "light" | "dark"

const SIZE: Record<MarkName, { width: number; height: number }> = {
  "light-shadow": { width: 887, height: 1392 },
  light: { width: 887, height: 1200 },
  dark: { width: 887, height: 1200 },
}

export function Mark({
  name,
  alt = "",
  priority = false,
}: {
  name: MarkName
  alt?: string
  priority?: boolean
}) {
  const size = SIZE[name]
  const base = `/brand/ion-3d-${name}`
  return (
    <picture>
      <source srcSet={`${base}.webp`} type="image/webp" />
      <img
        src={`${base}.png`}
        alt={alt}
        width={size.width}
        height={size.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  )
}
