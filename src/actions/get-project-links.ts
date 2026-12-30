'use server'

import { cache } from 'react'
import { getLinks } from '@/lib/projects'
import { safeClient } from '@/lib/safe-action'

export const getProjectLinks = safeClient.action(cache(getLinks))
