import Image from "next/image"
import type { Doctor } from "@/lib/content"
import { cn } from "@/lib/utils"

export function DoctorPhoto({
  doctor,
  className,
  alt = "",
}: {
  doctor: Doctor
  className?: string
  alt?: string
}) {
  return (
    <Image
      src={doctor.photo}
      alt={alt}
      width={640}
      height={640}
      className={cn("aspect-square rounded-full object-cover", className)}
    />
  )
}
