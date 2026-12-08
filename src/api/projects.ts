import {
  PROJECT_KINDS,
  TAGS,
  type Project,
  type ProjectKind,
  type Tag,
} from '../types/types'
import type { Language } from '../i18n/language'
import { fetchJson } from './client'
import { isRecord, keepValidData } from './validation'

const PROJECTS_FILE = 'projects.json'

function isTag(value: unknown): value is Tag {
  return TAGS.some((tag) => tag === value)
}

function isProjectKind(value: unknown): value is ProjectKind {
  return PROJECT_KINDS.some((kind) => kind === value)
}

export function isProject(x: unknown): x is Project {
  return (
    isRecord(x) &&
    typeof x.id === 'string' &&
    typeof x.title === 'string' &&
    typeof x.subtitle === 'string' &&
    typeof x.description === 'string' &&
    typeof x.problem === 'string' &&
    typeof x.solution === 'string' &&
    Array.isArray(x.learned) &&
    x.learned.every((t) => typeof t === 'string') &&
    Array.isArray(x.tags) &&
    x.tags.every(isTag) &&
    Array.isArray(x.collaborators) &&
    x.collaborators.every((t) => typeof t === 'string') &&
    (x.liveUrl === undefined || typeof x.liveUrl === 'string') &&
    (x.repoUrl === undefined || typeof x.repoUrl === 'string') &&
    isProjectKind(x.kind) &&
    typeof x.date === 'string' &&
    (x.duration === undefined || typeof x.duration === 'string') &&
    (x.featured === undefined || typeof x.featured === 'boolean')
  )
}

export async function getProjects(language: Language): Promise<Project[]> {
  const fileName = `${language}/${PROJECTS_FILE}`
  const rawProjects = await fetchJson(fileName)
  const projects = keepValidData(rawProjects, isProject, fileName)
  return projects
}
