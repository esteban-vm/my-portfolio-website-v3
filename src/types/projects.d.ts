export interface BaseProject {
  demo: string
  repo: string
  screenshots: string[]
}

export interface Project extends BaseProject {
  description: string
  placeholders: string[]
  slug: string
  title: string
}
