import type { ClassValue } from 'clsx'
import { clsx } from 'clsx'
import path from 'node:path'
import sharp from 'sharp'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  // eslint-disable-next-line tailwindcss/no-custom-classname
  return twMerge(clsx(inputs))
}

export async function createPlaceholder(src: string) {
  try {
    let input: ArrayBuffer | string

    if (src.startsWith('http')) {
      const response = await fetch(src)
      input = await response.arrayBuffer()
    } else {
      input = path.join(process.cwd(), 'public', src)
    }

    const buffer = await sharp(input)
      .resize({ fit: 'contain', height: 10, width: 10 })
      .blur()
      .toFormat('webp')
      .toBuffer()

    return `data:image/webp;base64,${buffer.toString('base64')}`
  } catch {
    return 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
  }
}

export function createSlug(title: string) {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}
