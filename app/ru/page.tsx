import { HomePage } from "@/components/site/home-page"
import { homeMetadata } from "@/lib/seo"

export const metadata = homeMetadata("ru")

export default function RussianPage() {
  return <HomePage />
}
