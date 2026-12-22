import { isRouteErrorResponse, useRouteError } from 'react-router'
import { Button, ButtonLink } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { usePageMeta } from '@/hooks/usePageMeta'
import { paths } from '@/lib/paths'

export default function ErrorPage() {
  const error = useRouteError()
  const isNotFound = isRouteErrorResponse(error) && error.status === 404
  const title = isNotFound ? 'Nie znaleźliśmy tej strony' : 'Coś poszło nie tak'
  usePageMeta(title, 'Strona jest niedostępna.')

  return (
    <div className="shell py-16">
      <h1 className="sr-only">{title}</h1>
      <EmptyState
        title={title}
        text={isNotFound ? 'Adres jest nieprawidłowy albo strona została przeniesiona.' : 'Sprawdź połączenie z internetem i odśwież stronę.'}
      >
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          {!isNotFound && <Button onClick={() => window.location.reload()}>Odśwież stronę</Button>}
          <ButtonLink to={paths.home} variant={isNotFound ? 'primary' : 'secondary'}>
            Wróć na start
          </ButtonLink>
          <ButtonLink to={paths.topics} variant="secondary">
            Przeglądaj tematy
          </ButtonLink>
        </div>
      </EmptyState>
    </div>
  )
}
