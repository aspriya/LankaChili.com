// Static list of common Sri Lankan chili categories
const categories = [
  'Nai Miris (Birds Eye)',
  'Kochchi',
  'Green Chili',
  'Dried Chili',
  'Maldive Chili',
]

export async function GET() {
  return Response.json(categories)
}
