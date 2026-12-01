import type { Metadata } from "next"
import { HomePage } from "@/components/site/home-page"
import { getRequestLanguage, homeMetadata } from "@/lib/seo"

export async function generateMetadata(): Promise<Metadata> {
  const { language } = await getRequestLanguage()
  return homeMetadata(language)
}

export default function Page() {
  return <HomePage />
}
