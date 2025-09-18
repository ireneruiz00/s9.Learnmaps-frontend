export interface Learnmap {
  _id: string
  title: string
  description: string
  category: string
  visibility: "public" | "private"
  status: string
  tags: string[]
}