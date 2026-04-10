import { useNavigate } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function OnboardingDonePage() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="flex justify-center">
          <CheckCircle className="size-16 text-green-500" />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">
          You're All Set!
        </h1>
        <p className="text-muted-foreground">
          Your workspace is ready. Start building digital humans and connecting
          channels from your dashboard.
        </p>
        <Button size="lg" onClick={() => navigate('/dashboard')}>
          Go to Dashboard
        </Button>
      </div>
    </div>
  )
}
