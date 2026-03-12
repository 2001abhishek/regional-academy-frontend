import { ExamArticles } from "@/components/exam/articles"
import examData from "@/exam-articles.json"
import { notFound } from "next/navigation"

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function ExamPage({ params }: PageProps) {
  const { slug } = await params
  const data = (examData as any)[slug]

  if (!data) {
    notFound()
  }

  return <ExamArticles data={data} />
}

export async function generateStaticParams() {
  return Object.keys(examData).map((slug) => ({
    slug,
  }))
}