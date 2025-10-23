import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(
  number: number | string,
  options: {
    locales?: string | string[];
    style?: Intl.NumberFormatOptions['style'];
    notation?: Intl.NumberFormatOptions['notation'];
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
  } = {}
) {
  const {
    locales = 'en-US',
    style = 'decimal',
    notation = 'standard',
    minimumFractionDigits = 0,
    maximumFractionDigits = 1,
  } = options;

  return new Intl.NumberFormat(locales, {
    style,
    notation,
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(Number(number));
}
