import Image from "next/image"
import type { Doctor } from "@/lib/content"
import { cn } from "@/lib/utils"

export function DoctorPhoto({
  doctor,
  className,
  alt = "",
  sizes = "80px",
  preload = false,
}: {
  doctor: Doctor
  className?: string
  alt?: string
  /** Rendered width, so phones are not sent the 640px original for a thumbnail. */
  sizes?: string
  preload?: boolean
}) {
  return (
    <Image
      src={doctor.photo}
      alt={alt}
      width={640}
      height={640}
      sizes={sizes}
      unoptimized
      preload={preload}
      fetchPriority={preload ? "high" : undefined}
      className={cn("aspect-square rounded-full object-cover", className)}
    />
  )
}
