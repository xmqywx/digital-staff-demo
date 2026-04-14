import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { WizardShell } from '@/components/digital-humans/creation-wizard/wizard-shell'

export default function NewDigitalHumanPage() {
  return (
    <PageTransition>
      <PageHeader
        title="Create Digital Human"
        description="Set up a business-facing digital human with approved skills and MVP channel delivery."
      />
      <div className="mt-6">
        <WizardShell />
      </div>
    </PageTransition>
  )
}
