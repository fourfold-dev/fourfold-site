import { BrowserRouter, Route, Routes } from 'react-router'
import BlogPage from './pages/BlogPage.tsx'
import HomePage from './pages/HomePage.tsx'
import MemberPage from './pages/MemberPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import PostPage from './pages/PostPage.tsx'
import ProjectsPage from './pages/ProjectsPage.tsx'
import TeamPage from './pages/TeamPage.tsx'
import ProjectDetails from './pages/ProjectDetails.tsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/team/:slug" element={<MemberPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<PostPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
