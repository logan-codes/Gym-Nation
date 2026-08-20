import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  className?: string
  titleClassName?: string
  align?: "left" | "center" | "right"
  id?: string
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  className,
  titleClassName,
  align = "left",
  id,
}: SectionHeaderProps) {
  const alignClass = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  }[align]

  return (
    <div className={cn("max-w-2xl", alignClass, className)}>
      {eyebrow && (
        <p className="eyebrow mb-3" aria-label={`Section: ${eyebrow}`}>
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          "font-display text-4xl font-light leading-tight tracking-tight text-foreground lg:text-5xl",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
          {subtitle}
        </p>
      )}
    </div>
  )
}
