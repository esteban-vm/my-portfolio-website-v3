export interface BaseProject {
  demo: string
  repo: string
  screenshot: string
}

export interface Project extends BaseProject {
  description: string
  slug: string
  title: string
}
