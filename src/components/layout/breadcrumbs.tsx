import { useLocation, Link } from 'react-router-dom'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

const SEGMENT_LABELS: Record<string, string> = {
  dashboard: 'Dashboard',
  'digital-humans': 'Digital Humans',
  conversations: 'Conversations',
  approvals: 'Approvals',
  analytics: 'Analytics',
  templates: 'Templates',
  skills: 'Skills',
  integrations: 'Integrations',
  settings: 'Settings',
  new: 'Create',
}

export function Breadcrumbs() {
  const location = useLocation()
  const segments = location.pathname.split('/').filter(Boolean)

  if (segments.length === 0) return null

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {segments.map((segment, index) => {
          const path = '/' + segments.slice(0, index + 1).join('/')
          const label = SEGMENT_LABELS[segment] ?? segment
          const isLast = index === segments.length - 1

          return (
            <BreadcrumbItem key={path}>
              {index > 0 && <BreadcrumbSeparator />}
              {isLast ? (
                <BreadcrumbPage>{label}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink render={<Link to={path} />}>
                  {label}
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
