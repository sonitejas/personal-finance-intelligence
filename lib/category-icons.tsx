import {
  Car,
  Film,
  Fuel,
  Gift,
  Home,
  ShoppingBag,
  Tag,
  TrendingUp,
  UtensilsCrossed,
  Wallet,
  Zap,
  type LucideIcon,
} from 'lucide-react'

const ICON_MAP: Record<string, LucideIcon> = {
  Car,
  Film,
  Fuel,
  Gift,
  Home,
  ShoppingBag,
  Tag,
  TrendingUp,
  UtensilsCrossed,
  Wallet,
  Zap,
}

export function getCategoryIcon(iconName?: string): LucideIcon {
  if (!iconName) {
    return Tag
  }

  return ICON_MAP[iconName] ?? Tag
}
