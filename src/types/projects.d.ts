export interface BaseProject {
  demo: string
  repo: string
  screenshots: string[]
}

export interface Project extends BaseProject, ProjectLink {
  placeholders: string[]
}

export interface ProjectLink {
  description: string
  slug: string
  title: string
}
