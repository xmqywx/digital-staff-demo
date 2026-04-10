import { Outlet, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { useDigitalHumansStore } from '@/stores/digital-humans'
import { STATUS_CONFIG } from '@/lib/constants'

export function ChatLayout() {
  const navigate = useNavigate()
  const { digitalHumanId } = useParams<{ digitalHumanId: string }>()
  const getById = useDigitalHumansStore((s) => s.getById)
  const dh = digitalHumanId ? getById(digitalHumanId) : undefined

  return (
    <div className="flex h-svh flex-col">
      <header className="flex h-14 shrink-0 items-center gap-3 border-b px-4">
        <Button variant="ghost" size="icon-sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="size-4" />
          <span className="sr-only">Go back</span>
        </Button>
        {dh && (
          <>
            <Avatar size="sm">
              <AvatarImage src={dh.avatarUrl} alt={dh.name} />
              <AvatarFallback>{dh.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-semibold">{dh.name}</span>
            <Badge variant="secondary" className="text-xs">
              <span
                className={`mr-1 inline-block size-1.5 rounded-full ${STATUS_CONFIG[dh.runtimeStatus].dotClass}`}
              />
              {STATUS_CONFIG[dh.runtimeStatus].label}
            </Badge>
          </>
        )}
      </header>
      <div className="flex-1 overflow-hidden">
        <Outlet />
      </div>
    </div>
  )
}
