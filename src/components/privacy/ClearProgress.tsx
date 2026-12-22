import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { progressStore } from '@/lib/progress'

export function ClearProgress() {
  const [step, setStep] = useState<'idle' | 'confirm' | 'done'>('idle')

  return (
    <div className="rounded-card border border-line bg-mist p-5">
      <p className="font-semibold">Usuń dane zapisane w tej przeglądarce</p>
      <p className="mt-1 text-slate" role="status">
        {step === 'idle' && 'Usuniesz wyniki quizów, niedokończone podejścia i oznaczenia tematów.'}
        {step === 'confirm' && 'Na pewno? Tej operacji nie można cofnąć.'}
        {step === 'done' && 'Gotowe. Dane zostały usunięte.'}
      </p>
      {step === 'idle' && (
        <Button variant="secondary" className="mt-4" onClick={() => setStep('confirm')}>
          Wyczyść postępy
        </Button>
      )}
      {step === 'confirm' && (
        <div className="mt-4 flex flex-wrap gap-3">
          <Button
            onClick={() => {
              progressStore.clear()
              setStep('done')
            }}
          >
            Tak, usuń
          </Button>
          <Button variant="secondary" onClick={() => setStep('idle')}>
            Anuluj
          </Button>
        </div>
      )}
    </div>
  )
}
