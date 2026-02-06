export interface AuthResponse {
  token: string
  user: UserAuth
}

export interface UserAuth {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
}

export interface SignInInput {
  email: string
  password: string
  remember?: boolean
}

export interface SignUpInput {
  email: string
  password: string
  full_name: string
  org_name?: string
}
