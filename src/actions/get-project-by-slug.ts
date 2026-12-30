'use server'

import type { Project } from '@/types/projects'
import { cache } from 'react'
import { z } from 'zod'
import { BASE_PROJECTS, PROJECTS_WITH_SLUGS } from '@/lib/constants'
import { getLinks, getPlaceholder } from '@/lib/projects'
import { safeClient } from '@/lib/safe-action'

export const getProjectBySlug = safeClient.inputSchema(z.object({ slug: z.string() })).action(
  cache(async ({ parsedInput }): Promise<Project | undefined> => {
    const projectIndex = PROJECTS_WITH_SLUGS.findIndex((p) => p.slug === parsedInput.slug)
    if (projectIndex === -1) return

    const projectLinks = await getLinks()
    const baseProject = BASE_PROJECTS[projectIndex]
    const projectLink = projectLinks[projectIndex]
    const placeholders: string[] = []

    for (const screenshot of baseProject.screenshots) {
      const placeholder = await getPlaceholder(screenshot)
      placeholders.push(placeholder)
    }

    return {
      ...baseProject,
      ...projectLink,
      placeholders,
    }
  })
)
