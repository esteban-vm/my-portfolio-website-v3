export interface BaseProject {
  demo: string
  repo: string
  screenshots: string[]
}

export interface Project extends BaseProject, ProjectLink {
  placeholders: string[]
}

export interface ProjectLink extends Pick<ProjectWithSlug, 'slug'> {
  description: string
  title: string
}

export interface ProjectWithSlug extends BaseProject {
  slug: string
}
