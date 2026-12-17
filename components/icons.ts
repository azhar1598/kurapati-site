import {
  Baby,
  Bandage,
  Brain,
  Droplets,
  HeartPulse,
  Microscope,
  Moon,
  Scissors,
  Smile,
  Stethoscope,
  Syringe,
  Thermometer,
  type LucideIcon,
} from "lucide-react"

/** Keyed by the service ids in lib/content.ts. */
export const serviceIcons: Record<string, LucideIcon> = {
  pediatrics: Smile,
  neonatology: Baby,
  intensive: HeartPulse,
  vaccines: Syringe,
  medicine: Stethoscope,
  surgery: Scissors,
  "pediatric-surgery": Bandage,
  endocrinology: Droplets,
  neurology: Brain,
  diagnostics: Microscope,
}

/** Keyed by the parent guide slugs in lib/content.ts. */
export const guideIcons: Record<string, LucideIcon> = {
  tonight: Moon,
  fever: Thermometer,
  vaccines: Syringe,
  newborn: Baby,
}

export const fallbackIcon: LucideIcon = Stethoscope
