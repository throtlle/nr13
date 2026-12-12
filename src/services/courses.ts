import type { RecordModel } from 'pocketbase'
import pb from '@/lib/pocketbase/client'

export interface Course {
  id: string
  title: string
  slug: string
  category: string
  coverUrl?: string
  shortDescription: string
  description: string
  objectives: string
  targetAudience: string
  workload: number
  syllabus: string[]
  prerequisites: string
  instructor: string
  modules: string[]
  materials: string[]
  assessments: string
  completionCriteria: string
}

function stringList(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : []
}

function mapCourse(record: RecordModel): Course {
  const coverUrl = record.cover
    ? pb.files.getURL(record, record.cover, { thumb: '640x360' })
    : undefined
  return {
    id: record.id,
    title: String(record.title ?? ''),
    slug: String(record.slug ?? ''),
    category: String(record.category ?? ''),
    coverUrl,
    shortDescription: String(record.short_description ?? ''),
    description: String(record.description ?? ''),
    objectives: String(record.objectives ?? ''),
    targetAudience: String(record.target_audience ?? ''),
    workload: Number(record.workload ?? 0),
    syllabus: stringList(record.syllabus),
    prerequisites: String(record.prerequisites ?? ''),
    instructor: String(record.instructor ?? ''),
    modules: stringList(record.modules),
    materials: stringList(record.materials),
    assessments: String(record.assessments ?? ''),
    completionCriteria: String(record.completion_criteria ?? ''),
  }
}

export async function listPublishedCourses(category?: string): Promise<Course[]> {
  const filter = category
    ? pb.filter('published = true && category = {:category}', { category })
    : 'published = true'
  const records = await pb.collection('courses').getFullList({ filter, sort: '-created' })
  return records.map(mapCourse)
}

export async function getPublishedCourse(id: string): Promise<Course | null> {
  if (!/^[a-z0-9]{15}$/.test(id)) return null
  try {
    const record = await pb.collection('courses').getOne(id, { filter: 'published = true' })
    return mapCourse(record)
  } catch {
    return null
  }
}
