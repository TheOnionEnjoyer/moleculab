import type { ReactNode } from 'react'
import { ClearProgress } from '@/components/privacy/ClearProgress'
import { Placeholder } from '@/components/privacy/Placeholder'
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

const listClass = 'list-disc space-y-1.5 pl-6 marker:text-atom'
const linkClass = 'font-medium text-brand underline underline-offset-4 hover:text-navy'

export default function PrivacyPage() {
  usePageMeta('Polityka prywatności', 'Jakie dane przetwarza MolecuLab, co zapisuje się w przeglądarce i jakie prawa Ci przysługują.')

  return (
    <>
      <PageHeader
        title="Polityka prywatności"
        lead="W skrócie: nie prosimy o dane osobowe, nie zakładasz konta i nie śledzimy Cię. Postępy w nauce zostają w Twojej przeglądarce."
      />
      <div className="shell py-14">
        <div className="max-w-[44rem] space-y-11 text-[1.06rem] leading-relaxed">
          <p className="rounded-card border border-dashed border-error bg-error-soft p-5">
            <strong>Wersja robocza.</strong> Przed publikacją właściciel strony musi uzupełnić oznaczone pola
            i zweryfikować treść z rzeczywistym sposobem działania hostingu, najlepiej z pomocą prawnika.
          </p>

          <PolicySection title="1. Administrator danych">
            <p>
              Administratorem danych osobowych jest <Placeholder>imię i nazwisko lub nazwa administratora</Placeholder>,{' '}
              <Placeholder>adres korespondencyjny</Placeholder>.
            </p>
          </PolicySection>

          <PolicySection title="2. Jakie dane mogą być przetwarzane">
            <p>
              Strona nie ma formularzy, kont ani newslettera. Nie korzysta z narzędzi analitycznych ani reklamowych,
              a czcionki i grafiki są ładowane z tego samego serwera co strona.
            </p>
            <ul className={listClass}>
              <li>
                <strong>Dane techniczne serwera.</strong> Dostawca hostingu może automatycznie zapisywać w logach adres
                IP, datę i godzinę żądania, adres podstrony oraz informacje o przeglądarce. Dostawca:{' '}
                <Placeholder>nazwa dostawcy hostingu i zakres logów</Placeholder>.
              </li>
              <li>
                <strong>Korespondencja.</strong> Jeśli do nas napiszesz, przetwarzamy dane podane w wiadomości.
              </li>
            </ul>
            <p>
              To, co wpisujesz w wyszukiwarkę, jest przetwarzane w przeglądarce. Hasło pojawia się jednak w adresie
              strony, więc po jej odświeżeniu lub otwarciu takiego linku może trafić do logów serwera.
            </p>
          </PolicySection>

          <PolicySection title="3. Cele i podstawy prawne">
            <ul className={listClass}>
              <li>
                Zapewnienie działania i bezpieczeństwa strony: prawnie uzasadniony interes administratora (art. 6 ust. 1
                lit. f RODO).
              </li>
              <li>Odpowiedź na wiadomość: prawnie uzasadniony interes administratora (art. 6 ust. 1 lit. f RODO).</li>
            </ul>
            <p>
              <Placeholder>potwierdzenie celów i podstaw prawnych przez administratora</Placeholder>
            </p>
          </PolicySection>

          <PolicySection title="4. Odbiorcy danych">
            <p>
              Dane techniczne może przetwarzać dostawca hostingu. Informacja o ewentualnym przekazywaniu danych poza
              Europejski Obszar Gospodarczy: <Placeholder>zgodnie z umową z dostawcą hostingu</Placeholder>.
            </p>
          </PolicySection>

          <PolicySection title="5. Jak długo przechowujemy dane">
            <ul className={listClass}>
              <li>
                Logi serwera: <Placeholder>okres przechowywania logów</Placeholder>.
              </li>
              <li>
                Korespondencja: <Placeholder>okres przechowywania wiadomości</Placeholder>.
              </li>
              <li>Postępy w nauce: do momentu, aż usuniesz je w swojej przeglądarce.</li>
            </ul>
          </PolicySection>

          <PolicySection title="6. Pliki cookie i pamięć przeglądarki">
            <p>
              Kod strony <strong>nie zapisuje plików cookie</strong>. Korzysta z pamięci lokalnej przeglądarki
              (localStorage), w której pod kluczem <code className="rounded bg-mist px-1.5 py-0.5 text-[0.95em]">moleculab:postepy</code>{' '}
              przechowuje:
            </p>
            <ul className={listClass}>
              <li>najlepsze wyniki quizów,</li>
              <li>niedokończone podejścia, żeby można było do nich wrócić,</li>
              <li>tematy oznaczone jako przerobione.</li>
            </ul>
            <p>
              Przeglądarka tymczasowo zapamiętuje też pozycję przewinięcia stron (sessionStorage) i usuwa ją po
              zamknięciu karty. Te informacje nie są wysyłane do nas ani do nikogo innego.
            </p>
            <ClearProgress />
          </PolicySection>

          <PolicySection title="7. Twoje prawa">
            <p>W zakresie, w jakim przetwarzamy Twoje dane osobowe, RODO daje Ci prawo do:</p>
            <ul className={listClass}>
              <li>dostępu do danych i otrzymania ich kopii,</li>
              <li>sprostowania, usunięcia lub ograniczenia przetwarzania,</li>
              <li>sprzeciwu wobec przetwarzania opartego na uzasadnionym interesie,</li>
              <li>
                skargi do Prezesa Urzędu Ochrony Danych Osobowych (
                <a href="https://uodo.gov.pl" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  uodo.gov.pl
                </a>
                ).
              </li>
            </ul>
            <p>Nie podejmujemy decyzji w sposób zautomatyzowany i nie tworzymy profili użytkowników.</p>
          </PolicySection>

          <PolicySection title="8. Linki do mediów społecznościowych">
            <p>
              W stopce są zwykłe linki do profili MolecuLab na Instagramie i TikToku. Nie osadzamy wtyczek tych
              serwisów, więc same w sobie nie przekazują im danych. Po kliknięciu przechodzisz na zewnętrzną stronę,
              na której obowiązują zasady jej właściciela.
            </p>
          </PolicySection>

          <PolicySection title="9. Kontakt">
            <p>
              W sprawach prywatności napisz na adres: <Placeholder>adres e-mail do kontaktu</Placeholder>.
            </p>
          </PolicySection>

          <PolicySection title="10. Zmiany polityki">
            <p>
              Politykę zaktualizujemy, jeśli zmieni się sposób działania strony. Data ostatniej aktualizacji:{' '}
              <Placeholder>data publikacji</Placeholder>.
            </p>
          </PolicySection>
        </div>
      </div>
    </>
  )
}
