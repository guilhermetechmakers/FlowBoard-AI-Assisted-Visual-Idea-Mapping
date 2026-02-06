export interface Project {
  id: string
  name: string
  description: string
  user_id: string
  thumbnail_url?: string
  last_activity_at: string
  created_at: string
  updated_at: string
}

export interface CreateProjectInput {
  name: string
  description: string
  user_id: string
}

export interface UpdateProjectInput {
  id: string
  name?: string
  description?: string
}
