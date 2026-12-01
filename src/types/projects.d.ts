export interface BaseProject {
  demo: string
  repo: string
  screenshot: string
  title: string
}

export interface Project extends BaseProject {
  description: string
  slug: string
}
