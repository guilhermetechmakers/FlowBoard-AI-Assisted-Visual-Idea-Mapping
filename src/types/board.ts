export type NodeType =
  | 'text'
  | 'research_link'
  | 'file'
  | 'image'
  | 'task'
  | 'table'
  | 'code'
  | 'note'

export interface BoardNode {
  id: string
  board_id: string
  type: NodeType
  title: string
  content?: string
  x: number
  y: number
  width?: number
  height?: number
  metadata?: Record<string, unknown>
  created_at: string
  updated_at: string
}

export interface BoardEdge {
  id: string
  board_id: string
  source_id: string
  target_id: string
  created_at: string
}

export interface Board {
  id: string
  project_id: string
  name: string
  nodes: BoardNode[]
  edges: BoardEdge[]
  created_at: string
  updated_at: string
}
