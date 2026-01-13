import { Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GITHUB_REPO } from '@/lib/constants'

export function GitHubStar() {
  return (
    <a
      href={`https://github.com/${GITHUB_REPO}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Button variant="outline" size="sm" className="gap-2">
        <Star className="h-4 w-4" />
        Star
      </Button>
    </a>
  )
}
