import { Outlet } from '@tanstack/react-router'
import SiteFooter from './SiteFooter.tsx'
import SiteHeader from './SiteHeader.tsx'
import './SiteLayout.css'

export default function SiteLayout() {
  return (
    <div className="site-layout">
      <SiteHeader />
      <div className="site-layout__content">
        <Outlet />
      </div>
      <SiteFooter />
    </div>
  )
}
