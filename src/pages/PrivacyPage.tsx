import type { ReactNode } from 'react'
import { ClearProgress } from '@/components/privacy/ClearProgress'
import { PageHeader } from '@/components/ui/PageHeader'
import { usePageMeta } from '@/hooks/usePageMeta'

function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-2xl font-bold">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

const linkClass = 'font-medium text-brand underline underline-offset-4 hover:text-navy'
const CONTACT_EMAIL = 'ceglarzmaja@gmail.com'

export default function PrivacyPage() {
  usePageMeta('Polityka prywatności', 'MolecuLab nie wymaga konta, nie używa plików cookie i prowadzi tylko zbiorcze statystyki odwiedzin.')

  return (
    <>
      <PageHeader
        title="Polityka prywatności"
        lead="W skrócie: nie zakładasz konta, nie używamy plików cookie, a odwiedziny liczymy tylko zbiorczo."
      />
      <div className="shell py-14">
        <div className="max-w-[44rem] space-y-11 text-[1.06rem] leading-relaxed">
          <PolicySection title="Bez kont i plików cookie">
            <p>
              MolecuLab nie ma kont, formularzy, newslettera ani bazy użytkowników. Nie wyświetlamy reklam,
              a strona nie zapisuje plików cookie.
            </p>
          </PolicySection>

          <PolicySection title="Statystyki odwiedzin">
            <p>
              Żeby wiedzieć, które materiały są przydatne, liczymy odwiedziny za pomocą GoatCounter. Widzimy zbiorcze
              liczby: otwierane podstrony, źródła wejść, przeglądarki, systemy, języki, szerokości ekranu i przybliżone
              lokalizacje. Nie wysyłamy haseł wpisanych w wyszukiwarkę ani wyników quizów.
            </p>
            <p>
              GoatCounter nie zapisuje adresów IP. Używa ich do ustalenia przybliżonej lokalizacji i najwyżej przez 8
              godzin trzyma w pamięci serwera, żeby nie liczyć tej samej wizyty wiele razy. Serwery działają w Niemczech
              i Finlandii. Szczegóły opisuje{' '}
              <a
                href="https://www.goatcounter.com/help/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                polityka prywatności GoatCounter
              </a>{' '}
              (po angielsku).
            </p>
          </PolicySection>

          <PolicySection title="Twoje postępy w nauce">
            <p>
              Wyniki quizów, niedokończone podejścia i przerobione tematy zapisują się tylko w Twojej przeglądarce. Nie
              trafiają do nas i nie mamy do nich dostępu. Możesz je usunąć w każdej chwili.
            </p>
            <ClearProgress />
          </PolicySection>

          <PolicySection title="Hosting">
            <p>
              Strona działa na serwerach GitHub Pages. GitHub zapisuje adresy IP odwiedzających ze względów
              bezpieczeństwa. My nie mamy wglądu w te zapisy. Szczegóły znajdziesz w{' '}
              <a
                href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                polityce prywatności GitHuba
              </a>{' '}
              (po angielsku).
            </p>
          </PolicySection>

          <PolicySection title="Linki do mediów społecznościowych">
            <p>
              W stopce są zwykłe linki do profili MolecuLab na Instagramie i TikToku. Po kliknięciu przechodzisz na
              zewnętrzną stronę, na której obowiązują zasady jej właściciela.
            </p>
          </PolicySection>

          <PolicySection title="Kontakt">
            <p>
              Masz pytanie? Napisz na adres{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>
              . Twój adres i treść wiadomości wykorzystamy tylko po to, żeby Ci odpowiedzieć.
            </p>
          </PolicySection>

          <p className="text-slate">Ostatnia aktualizacja: 22 grudnia 2026 r.</p>
        </div>
      </div>
    </>
  )
}
