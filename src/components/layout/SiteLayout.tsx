import { Outlet } from '@tanstack/react-router'
import SiteHeader from './SiteHeader.tsx'

export default function SiteLayout() {
  return (
    <>
      <SiteHeader />
      <Outlet />
    </>
  )
}
