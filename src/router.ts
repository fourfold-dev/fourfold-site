import {
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'
import BlogPage from './pages/BlogPage.tsx'
import HomePage from './pages/HomePage.tsx'
import MemberPage from './pages/MemberPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import PostPage from './pages/PostPage.tsx'
import ProjectDetails from './pages/ProjectDetails.tsx'
import ProjectsPage from './pages/ProjectsPage.tsx'
import TeamPage from './pages/TeamPage.tsx'
import SiteLayout from './components/layout/SiteLayout.tsx'
import { validateTeamSearch } from './lib/members.ts'
import { validateProjectsSearch } from './lib/projects.ts'

const rootRoute = createRootRoute({
  component: SiteLayout,
  notFoundComponent: NotFoundPage,
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

const teamRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/team',
  validateSearch: validateTeamSearch,
  component: TeamPage,
})

const memberRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/team/$slug',
  component: MemberPage,
})

const projectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/projects',
  validateSearch: validateProjectsSearch,
  component: ProjectsPage,
})

const projectDetailsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/projects/$id',
  component: ProjectDetails,
})

const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/blog',
  component: BlogPage,
})

const postRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/blog/$slug',
  component: PostPage,
})

export const router = createRouter({
  routeTree: rootRoute.addChildren([
    homeRoute,
    teamRoute,
    memberRoute,
    projectsRoute,
    projectDetailsRoute,
    blogRoute,
    postRoute,
  ]),
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
