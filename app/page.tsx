import type { Metadata } from "next"
import { HomePage } from "@/components/site/home-page"
import { homeMetadata } from "@/lib/seo"

export async function generateMetadata(): Promise<Metadata> {
  return homeMetadata()
}

export default function Page() {
  return <HomePage />
}
