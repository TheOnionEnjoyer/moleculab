import type { ContentMap } from '.'
import { eq, list, note, p, steps, table } from './blocks'

const content: ContentMap = {
  'podstawowe-pojecia-chemiczne': {
    intro:
      'Chemia opisuje substancje: z czego są zbudowane, jakie mają właściwości i jak zmieniają się jedne w drugie. Kilka precyzyjnych pojęć wystarczy, by mówić o tym bez nieporozumień.',
    sections: [
      {
        heading: 'Substancje i mieszaniny',
        blocks: [
          p('**Substancja chemiczna** ma stały skład i określone właściwości, np. temperaturę wrzenia czy gęstość. Substancje dzielimy na pierwiastki i związki chemiczne.'),
          p('**Mieszanina** powstaje, gdy połączymy co najmniej dwie substancje, a każda zachowa swoje właściwości. Jej skład może być dowolny, a składniki da się rozdzielić metodami fizycznymi.'),
          table(
            'Porównanie związku chemicznego i mieszaniny',
            ['Cecha', 'Związek chemiczny', 'Mieszanina'],
            ['Skład', 'stały', 'dowolny'],
            ['Właściwości składników', 'inne niż w związku', 'zachowane'],
            ['Rozdzielanie', 'tylko w reakcji chemicznej', 'metodami fizycznymi'],
            ['Przykład', 'woda $H2O$', 'woda z solą'],
          ),
        ],
      },
      {
        heading: 'Mieszaniny jednorodne i niejednorodne',
        blocks: [
          p('W mieszaninie **jednorodnej** składników nie widać nawet pod mikroskopem optycznym (powietrze, roztwór cukru, stop metali). W **niejednorodnej** można je rozróżnić (piasek z wodą, granit).'),
          p('Metodę rozdzielania dobieramy do różnicy we właściwościach składników:'),
          list(
            '**sączenie**: oddziela ciało stałe nierozpuszczone w cieczy,',
            '**odparowanie i krystalizacja**: pozwalają odzyskać rozpuszczoną substancję stałą,',
            '**destylacja**: rozdziela składniki o różnych temperaturach wrzenia,',
            '**chromatografia**: wykorzystuje różną szybkość wędrówki składników po nośniku.',
          ),
        ],
      },
      {
        heading: 'Zjawisko fizyczne a reakcja chemiczna',
        blocks: [
          p('W **zjawisku fizycznym** zmienia się postać lub stan skupienia, ale nie rodzaj substancji. Topniejący lód to wciąż $H2O$.'),
          p('W **reakcji chemicznej** z substratów powstają nowe substancje, czyli produkty. Często towarzyszą jej: zmiana barwy, wydzielanie gazu, pojawienie się osadu albo efekt cieplny.'),
          eq(['2 Mg + O2 -> 2 MgO', 'spalanie magnezu: powstaje nowa substancja, tlenek magnezu']),
          note('Rozpuszczanie to nie zawsze reakcja', 'Cukier rozpuszczony w wodzie można odzyskać przez odparowanie i nadal będzie cukrem. To przemiana fizyczna, choć kryształki „znikają”.'),
        ],
      },
      {
        heading: 'Atom, cząsteczka, symbol i wzór',
        blocks: [
          p('**Symbol** oznacza pierwiastek, np. $O$. **Wzór sumaryczny** podaje rodzaj i liczbę atomów, np. $CO2$. Liczba przed wzorem to **współczynnik**, a mała liczba po symbolu to **indeks stechiometryczny**.'),
          list('$2 H$: dwa pojedyncze atomy wodoru', '$H2$: jedna cząsteczka zbudowana z dwóch atomów wodoru', '$3 H2O$: trzy cząsteczki wody, czyli razem 6 atomów wodoru i 3 atomy tlenu'),
        ],
      },
    ],
    definitions: [
      { term: 'Pierwiastek chemiczny', text: 'Zbiór atomów o tej samej liczbie protonów w jądrze.' },
      { term: 'Związek chemiczny', text: 'Substancja zbudowana z atomów co najmniej dwóch różnych pierwiastków połączonych wiązaniami w stałym stosunku.' },
      { term: 'Cząsteczka', text: 'Obojętny elektrycznie zespół co najmniej dwóch atomów połączonych wiązaniami kowalencyjnymi.' },
    ],
    examples: [
      {
        problem: 'Jak rozdzielić mieszaninę piasku i soli kuchennej?',
        steps: [
          'Szukamy różnicy we właściwościach: sól rozpuszcza się w wodzie, piasek nie.',
          'Dodajemy wodę i mieszamy. Powstaje roztwór soli z zawieszonym piaskiem.',
          'Sączymy: piasek zostaje na sączku, roztwór przechodzi dalej.',
          'Odparowujemy wodę z przesączu i otrzymujemy kryształy soli.',
        ],
        answer: 'Rozpuszczenie w wodzie, sączenie, a potem odparowanie wody.',
      },
    ],
    summary: [
      'Substancje dzielimy na pierwiastki i związki chemiczne, a ich połączenia bez reakcji to mieszaniny.',
      'Mieszaniny rozdziela się metodami fizycznymi, związki chemiczne tylko w reakcjach.',
      'W reakcji chemicznej powstają nowe substancje, w zjawisku fizycznym nie.',
      'Współczynnik mówi o liczbie cząsteczek, indeks o liczbie atomów w cząsteczce.',
    ],
  },

  'budowa-atomu': {
    intro:
      'Atom jest niemal pusty: prawie cała jego masa skupia się w maleńkim jądrze. O właściwościach chemicznych decydują jednak elektrony, a zwłaszcza te najbardziej zewnętrzne.',
    sections: [
      {
        heading: 'Cząstki budujące atom',
        blocks: [
          p('Atom składa się z dodatnio naładowanego **jądra** oraz ujemnej **chmury elektronowej**. W jądrze znajdują się protony i neutrony, nazywane wspólnie nukleonami.'),
          table(
            'Podstawowe cząstki w atomie',
            ['Cząstka', 'Symbol', 'Ładunek', 'Masa', 'Położenie'],
            ['proton', '$p^{+}$', '+1', 'ok. 1 u', 'jądro'],
            ['neutron', '$n^{0}$', '0', 'ok. 1 u', 'jądro'],
            ['elektron', '$e^{-}$', '−1', 'ok. $\\frac{1}{1840}$ u', 'chmura elektronowa'],
          ),
          p('Atom jest obojętny elektrycznie, ponieważ liczba elektronów równa się liczbie protonów.'),
        ],
      },
      {
        heading: 'Liczba atomowa i masowa',
        blocks: [
          p('Atom opisujemy zapisem $^{A}_{Z}E$, w którym:'),
          list('**Z, liczba atomowa**: liczba protonów (w atomie także elektronów),', '**A, liczba masowa**: suma protonów i neutronów,', '**A − Z**: liczba neutronów.'),
          p('W jonach liczba elektronów jest inna niż w atomie. Kation powstaje przez oddanie elektronów, a anion przez ich przyjęcie. Jądro się przy tym nie zmienia.'),
        ],
      },
      {
        heading: 'Rozmieszczenie elektronów',
        blocks: [
          p('Elektrony zajmują **powłoki** oznaczane K, L, M, N… Powłoka o numerze n mieści najwyżej $2n^{2}$ elektronów, czyli kolejno 2, 8, 18, 32.'),
          p('Dokładniejszy opis uwzględnia **podpowłoki**: s (do 2 elektronów), p (do 6), d (do 10) i f (do 14). Zapełniają się one w kolejności rosnącej energii: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p…'),
          eq(
            ['_{11}Na: 1s^{2} 2s^{2} 2p^{6} 3s^{1}', 'zapis powłokowy: K² L⁸ M¹'],
            ['_{17}Cl: 1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{5}', 'zapis powłokowy: K² L⁸ M⁷'],
          ),
          note('Skąd wiadomo, gdzie jest elektron?', 'Nie wiadomo dokładnie. Orbital opisuje obszar, w którym prawdopodobieństwo znalezienia elektronu jest duże. Rysunki elektronów krążących po okręgach to tylko uproszczony model.'),
        ],
      },
      {
        heading: 'Elektrony walencyjne',
        blocks: [
          p('**Elektrony walencyjne** uczestniczą w tworzeniu wiązań. W pierwiastkach grup 1, 2 i 13–18 są to elektrony ostatniej powłoki. W pierwiastkach bloku d zaliczamy do nich także elektrony podpowłoki d przedostatniej powłoki.'),
          p('Sód ma 1 elektron walencyjny i łatwo go oddaje, tworząc $Na^{+}$. Chlor ma ich 7 i chętnie przyjmuje jeden, tworząc $Cl^{-}$.'),
        ],
      },
    ],
    definitions: [
      { term: 'Nukleony', text: 'Składniki jądra atomowego, czyli protony i neutrony.' },
      { term: 'Orbital atomowy', text: 'Funkcja opisująca stan elektronu w atomie. Obrazowo: obszar, w którym najłatwiej go znaleźć. Mieści najwyżej 2 elektrony.' },
      { term: 'Konfiguracja elektronowa', text: 'Zapis rozmieszczenia elektronów na powłokach i podpowłokach.' },
    ],
    formulas: [
      { expr: 'N = A - Z', text: 'liczba neutronów' },
      { expr: '2n^{2}', text: 'maksymalna liczba elektronów na powłoce o numerze n' },
    ],
    examples: [
      {
        problem: 'Ile protonów, neutronów i elektronów zawiera jon $^{27}_{13}Al^{3+}$?',
        steps: ['Liczba atomowa Z = 13, więc jon ma 13 protonów.', 'Liczba neutronów: 27 − 13 = 14.', 'Atom miałby 13 elektronów. Ładunek 3+ oznacza, że oddał 3, zostało więc 10.'],
        answer: '13 protonów, 14 neutronów i 10 elektronów.',
      },
      {
        problem: 'Zapisz konfigurację elektronową atomu siarki (Z = 16) i podaj liczbę elektronów walencyjnych.',
        steps: ['Rozmieszczamy 16 elektronów: 2 na 1s, 2 na 2s, 6 na 2p, 2 na 3s i pozostałe 4 na 3p.', 'Ostatnia powłoka (n = 3) zawiera 2 + 4 = 6 elektronów.'],
        answer: '$1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{4}$, 6 elektronów walencyjnych.',
      },
    ],
    summary: [
      'Liczba atomowa Z to liczba protonów i to ona decyduje, z jakim pierwiastkiem mamy do czynienia.',
      'Liczba masowa A to suma protonów i neutronów.',
      'Jony powstają przez oddanie lub przyjęcie elektronów, a jądro pozostaje bez zmian.',
      'Za właściwości chemiczne odpowiadają głównie elektrony walencyjne.',
    ],
  },

  izotopy: {
    intro:
      'Nie wszystkie atomy tego samego pierwiastka są identyczne. Mogą różnić się liczbą neutronów, a więc i masą. Dlatego masa atomowa chloru w tablicach wynosi 35,45 u, choć żaden pojedynczy atom tyle nie waży.',
    sections: [
      {
        heading: 'Czym różnią się izotopy',
        blocks: [
          p('Izotopy mają tę samą liczbę protonów (Z), ale różną liczbę neutronów, więc i różną liczbę masową (A). Mają tyle samo elektronów, dlatego ich właściwości chemiczne są niemal jednakowe.'),
          table(
            'Izotopy wodoru',
            ['Nazwa', 'Zapis', 'Protony', 'Neutrony'],
            ['prot', '$^{1}_{1}H$', '1', '0'],
            ['deuter', '$^{2}_{1}H$', '1', '1'],
            ['tryt', '$^{3}_{1}H$', '1', '2'],
          ),
        ],
      },
      {
        heading: 'Średnia masa atomowa',
        blocks: [
          p('Masa atomowa podana w układzie okresowym to **średnia ważona** mas izotopów występujących w przyrodzie. Wagami są ich zawartości procentowe.'),
          note('Szybka kontrola wyniku', 'Średnia musi leżeć między masą najlżejszego i najcięższego izotopu, bliżej tego, którego jest więcej.'),
        ],
      },
      {
        heading: 'Izotopy promieniotwórcze',
        blocks: [
          p('Jądra niektórych izotopów są nietrwałe i samorzutnie się rozpadają, emitując promieniowanie. **Okres półtrwania** to czas, po którym rozpada się połowa jąder w próbce.'),
          list(
            '**węgiel C-14**: określanie wieku znalezisk pochodzenia organicznego (okres półtrwania ok. 5730 lat),',
            '**jod I-131**: diagnostyka i leczenie chorób tarczycy,',
            '**kobalt Co-60**: radioterapia i sterylizacja sprzętu medycznego,',
            '**uran U-235**: paliwo w elektrowniach jądrowych.',
          ),
        ],
      },
    ],
    definitions: [
      { term: 'Izotopy', text: 'Odmiany tego samego pierwiastka, których atomy mają jednakową liczbę protonów, ale różną liczbę neutronów.' },
      { term: 'Nuklid', text: 'Zbiór atomów o określonej liczbie protonów i określonej liczbie neutronów.' },
      { term: 'Okres półtrwania', text: 'Czas, po którym liczba jąder izotopu promieniotwórczego maleje do połowy.' },
    ],
    formulas: [
      { expr: 'm = \\frac{A1 · p1 + A2 · p2 + …}{100%}', text: 'średnia masa atomowa; A – liczba masowa lub masa izotopu, p – jego zawartość w procentach' },
      { expr: 'N = N_{0} · (\\frac{1}{2})^{t/T}', text: 'liczba jąder pozostałych po czasie t; T – okres półtrwania' },
    ],
    examples: [
      {
        problem: 'Chlor składa się w około 75,8% z izotopu $^{35}Cl$ i w 24,2% z $^{37}Cl$. Oblicz średnią masę atomową chloru.',
        steps: ['Podstawiamy: $m = \\frac{35 · 75,8 + 37 · 24,2}{100}$ u.', 'Licznik: 2653 + 895,4 = 3548,4.', 'Po podzieleniu przez 100: 35,48 u, czyli około 35,5 u.'],
        answer: 'Około 35,5 u.',
      },
      {
        problem: 'Okres półtrwania pewnego izotopu wynosi 8 dni. Jaka część próbki pozostanie po 24 dniach?',
        steps: ['24 dni to 24 : 8 = 3 okresy półtrwania.', 'Po każdym zostaje połowa: $\\frac{1}{2} · \\frac{1}{2} · \\frac{1}{2} = \\frac{1}{8}$.'],
        answer: 'Jedna ósma, czyli 12,5% początkowej ilości.',
      },
    ],
    summary: [
      'Izotopy różnią się liczbą neutronów, a nie protonów.',
      'Mają niemal jednakowe właściwości chemiczne, lecz różnią się masą.',
      'Masa atomowa pierwiastka to średnia ważona mas jego izotopów.',
      'Po jednym okresie półtrwania zostaje połowa jąder, po dwóch jedna czwarta, po trzech jedna ósma.',
    ],
  },

  'uklad-okresowy-pierwiastkow': {
    intro:
      'Układ okresowy to nie lista do wykucia, lecz mapa. Położenie pierwiastka zdradza budowę jego atomu, a ta pozwala przewidzieć, jak będzie się zachowywał.',
    sections: [
      {
        heading: 'Grupy, okresy i bloki',
        blocks: [
          p('Pierwiastki ułożono według rosnącej liczby atomowej. Kolumny to **grupy** (jest ich 18), a wiersze to **okresy** (jest ich 7).'),
          list(
            '**Numer okresu** równa się liczbie powłok elektronowych.',
            '**Numer grupy** 1–2 równa się liczbie elektronów walencyjnych. W grupach 13–18 trzeba odjąć 10. Wyjątkiem jest hel, który ma 2 elektrony walencyjne.',
            '**Blok** (s, p, d, f) wskazuje podpowłokę, na której znajdują się elektrony o najwyższej energii.',
          ),
          table(
            'Nazwy wybranych grup',
            ['Grupa', 'Nazwa', 'Elektrony walencyjne', 'Typowy jon'],
            ['1 (bez wodoru)', 'litowce', '1', '$Na^{+}$'],
            ['2', 'berylowce', '2', '$Ca^{2+}$'],
            ['16', 'tlenowce', '6', '$O^{2-}$'],
            ['17', 'fluorowce', '7', '$Cl^{-}$'],
            ['18', 'helowce', '8 (hel: 2)', 'nie tworzą łatwo jonów'],
          ),
        ],
      },
      {
        heading: 'Jak zmieniają się właściwości',
        blocks: [
          p('Właściwości pierwiastków grup głównych zmieniają się regularnie, bo zmieniają się liczba powłok i ładunek jądra przyciągającego elektrony.'),
          table(
            'Kierunki zmian w układzie okresowym',
            ['Właściwość', 'W okresie (w prawo →)', 'W grupie (w dół ↓)'],
            ['Promień atomu', 'maleje', 'rośnie'],
            ['Elektroujemność', 'rośnie', 'maleje'],
            ['Energia jonizacji', 'na ogół rośnie', 'maleje'],
            ['Charakter metaliczny', 'maleje', 'rośnie'],
          ),
          p('Najbardziej elektroujemnym pierwiastkiem jest fluor (4,0 w skali Paulinga).'),
          note('Dlaczego promień maleje w okresie?', 'Elektrony trafiają na tę samą powłokę, a w jądrze przybywa protonów. Silniejsze przyciąganie „ściąga” chmurę elektronową bliżej jądra.'),
        ],
      },
      {
        heading: 'Metale i niemetale',
        blocks: [
          p('Metale zajmują lewą i środkową część układu. Łatwo oddają elektrony, tworząc kationy. Niemetale znajdują się po prawej stronie i u góry (oraz wodór) i chętnie przyjmują elektrony.'),
          p('Aktywność litowców **rośnie w dół** grupy, ponieważ elektron walencyjny jest coraz dalej od jądra. Aktywność fluorowców **maleje w dół** grupy, bo coraz trudniej przyciągnąć dodatkowy elektron.'),
          eq(['2 Na + 2 H2O -> 2 NaOH + H2↑', 'litowce reagują z wodą, tworząc wodorotlenek i wodór'], ['Cl2 + 2 KBr -> 2 KCl + Br2', 'aktywniejszy fluorowiec wypiera mniej aktywny']),
        ],
      },
    ],
    definitions: [
      { term: 'Prawo okresowości', text: 'Właściwości pierwiastków uporządkowanych według rosnącej liczby atomowej powtarzają się okresowo.' },
      { term: 'Elektroujemność', text: 'Miara zdolności atomu do przyciągania elektronów w wiązaniu.' },
      { term: 'Energia jonizacji', text: 'Energia potrzebna do oderwania elektronu od atomu w stanie gazowym.' },
    ],
    examples: [
      {
        problem: 'Pierwiastek leży w 3. okresie i 16. grupie. Określ liczbę powłok, elektronów walencyjnych i podaj jego nazwę.',
        steps: ['3. okres oznacza 3 powłoki elektronowe.', '16. grupa: 16 − 10 = 6 elektronów walencyjnych.', 'Zapis powłokowy K² L⁸ M⁶ daje razem 16 elektronów, czyli Z = 16.'],
        answer: '3 powłoki, 6 elektronów walencyjnych. To siarka.',
      },
      {
        problem: 'Który atom jest większy: sodu czy chloru?',
        steps: ['Oba leżą w 3. okresie, mają więc tyle samo powłok.', 'Jądro chloru ma 17 protonów, a sodu 11. Chlor silniej przyciąga elektrony.'],
        answer: 'Atom sodu, ponieważ w okresie promień maleje w prawo.',
      },
    ],
    summary: [
      'Okres mówi o liczbie powłok, a grupa o liczbie elektronów walencyjnych.',
      'W okresie w prawo rośnie elektroujemność i maleje promień atomu.',
      'W grupie w dół rośnie promień i charakter metaliczny.',
      'Pierwiastki z jednej grupy mają podobne właściwości, bo mają tyle samo elektronów walencyjnych.',
    ],
  },

  'wiazania-chemiczne': {
    intro:
      'Dlaczego sól topi się dopiero w 801 °C, a tlen jest gazem? Odpowiedź kryje się w wiązaniach, czyli w tym, jak atomy dzielą się elektronami lub je sobie przekazują.',
    sections: [
      {
        heading: 'Po co atomom wiązania',
        blocks: [
          p('Utworzenie wiązania obniża energię układu. Wiele atomów pierwiastków grup głównych dąży przy tym do trwałej konfiguracji najbliższego gazu szlachetnego: **dubletu** (2 elektrony, jak hel) lub **oktetu** (8 elektronów).'),
          p('Rodzaj wiązania można wstępnie ocenić z różnicy elektroujemności (ΔE) łączących się atomów.'),
          table(
            'Orientacyjna ocena rodzaju wiązania',
            ['Różnica elektroujemności', 'Rodzaj wiązania', 'Przykład'],
            ['od 0 do ok. 0,4', 'kowalencyjne niespolaryzowane', '$Cl2$, $N2$'],
            ['od ok. 0,4 do ok. 1,7', 'kowalencyjne spolaryzowane', '$HCl$, $H2O$'],
            ['powyżej ok. 1,7', 'jonowe', '$NaCl$, $MgO$'],
          ),
          note('To przybliżenie, nie ścisła granica', 'Fluorowodór ma ΔE = 1,9, a mimo to jest związkiem kowalencyjnym. Wiązania jonowe tworzą zwykle metale z niemetalami, dlatego sprawdź też rodzaj pierwiastków.'),
        ],
      },
      {
        heading: 'Wiązanie jonowe',
        blocks: [
          p('Atom metalu oddaje elektrony, a niemetalu je przyjmuje. Powstałe jony o przeciwnych ładunkach przyciągają się i tworzą **sieć krystaliczną**.'),
          eq(['Na -> Na^{+} + e^{-}', 'sód oddaje elektron'], ['Cl + e^{-} -> Cl^{-}', 'chlor go przyjmuje']),
          p('Związki jonowe mają wysokie temperatury topnienia, są kruche i przewodzą prąd po stopieniu lub rozpuszczeniu w wodzie, bo dopiero wtedy jony mogą się przemieszczać.'),
        ],
      },
      {
        heading: 'Wiązanie kowalencyjne',
        blocks: [
          p('Atomy **uwspólniają pary elektronowe**. Mogą dzielić jedną ($Cl–Cl$), dwie ($O=O$) lub trzy pary ($N≡N$). Pierwsza para tworzy wiązanie σ, każda kolejna wiązanie π.'),
          p('Gdy atomy różnią się elektroujemnością, para przesuwa się ku bardziej elektroujemnemu. Powstają cząstkowe ładunki δ+ i δ−, a wiązanie jest **spolaryzowane**.'),
          p('W wiązaniu **koordynacyjnym** oba elektrony wspólnej pary pochodzą od jednego atomu. Tak powstaje np. jon amonu:'),
          eq('NH3 + H^{+} -> NH4^{+}'),
        ],
      },
      {
        heading: 'Wiązanie metaliczne i wodorowe',
        blocks: [
          p('W **metalach** kationy tworzą sieć, a elektrony walencyjne poruszają się swobodnie między nimi. Dlatego metale przewodzą prąd i ciepło oraz dają się kuć.'),
          p('**Wiązanie wodorowe** to oddziaływanie między atomem wodoru połączonym z F, O lub N a wolną parą elektronową takiego atomu. Jest słabsze od wiązań jonowych i kowalencyjnych, ale tłumaczy wysoką temperaturę wrzenia wody i to, że lód pływa.'),
        ],
      },
    ],
    definitions: [
      { term: 'Wiązanie jonowe', text: 'Przyciąganie elektrostatyczne między kationami i anionami.' },
      { term: 'Wiązanie kowalencyjne', text: 'Wiązanie powstające przez uwspólnienie pary lub par elektronowych.' },
      { term: 'Dipol', text: 'Cząsteczka, w której środki ładunku dodatniego i ujemnego się nie pokrywają, np. cząsteczka wody.' },
    ],
    examples: [
      {
        problem: 'Określ rodzaj wiązania w $MgO$ i $NH3$. Elektroujemności: Mg 1,2; O 3,5; N 3,0; H 2,1.',
        steps: ['MgO: ΔE = 3,5 − 1,2 = 2,3. Łączą się metal i niemetal.', '$NH3$: ΔE = 3,0 − 2,1 = 0,9. Łączą się dwa niemetale.'],
        answer: 'W $MgO$ wiązanie jonowe, w $NH3$ kowalencyjne spolaryzowane.',
      },
      {
        problem: 'Dlaczego cząsteczka $CO2$ nie jest dipolem, choć jej wiązania są spolaryzowane?',
        steps: ['Cząsteczka jest liniowa: O=C=O.', 'Dwa jednakowo spolaryzowane wiązania są zwrócone w przeciwne strony, więc ich momenty dipolowe się znoszą.'],
        answer: 'Decyduje symetria: polarne wiązania mogą dać niepolarną cząsteczkę.',
      },
    ],
    summary: [
      'Wiązanie jonowe to przekazanie elektronów, kowalencyjne to ich uwspólnienie.',
      'Im większa różnica elektroujemności, tym bardziej spolaryzowane wiązanie.',
      'O polarności cząsteczki decydują zarówno wiązania, jak i jej kształt.',
      'Wiązania wodorowe działają między cząsteczkami i silnie wpływają na właściwości wody.',
    ],
  },

  'wartosciowosc-i-stopien-utlenienia': {
    intro:
      'Wartościowość pomaga ułożyć wzór, a stopień utlenienia pozwala śledzić elektrony w reakcjach. Często mają tę samą wartość liczbową, ale nie znaczą tego samego.',
    sections: [
      {
        heading: 'Wartościowość',
        blocks: [
          p('Wartościowość to liczba wiązań, które tworzy atom danego pierwiastka. Zapisujemy ją cyfrą rzymską i nie ma ona znaku. Wodór jest jednowartościowy, a tlen w związkach dwuwartościowy.'),
          p('W związku dwóch pierwiastków obowiązuje zasada: wartościowość × indeks jest jednakowe po obu stronach. W praktyce wartościowości zapisujemy „na krzyż”:'),
          steps('Zapisz symbole i wartościowości: Al (III), O (II).', 'Przenieś wartości na krzyż jako indeksy: $Al2O3$.', 'Jeśli to możliwe, skróć indeksy, np. zamiast $S2O6$ zapisz $SO3$.', 'Sprawdź: 2 · III = 3 · II.'),
        ],
      },
      {
        heading: 'Stopień utlenienia',
        blocks: [
          p('Stopień utlenienia to **umowny ładunek**, jaki miałby atom, gdyby wszystkie wiązania w cząsteczce były jonowe. Ma znak i może wynosić zero.'),
          p('Ustalamy go według reguł:'),
          list(
            'W pierwiastku w stanie wolnym wynosi 0, np. $O2$, $Fe$.',
            'Suma stopni utlenienia w cząsteczce wynosi 0, a w jonie równa się jego ładunkowi.',
            'Metale grupy 1 mają w związkach +I, grupy 2: +II, a glin zwykle +III.',
            'Fluor w związkach zawsze ma −I.',
            'Wodór ma +I, a w wodorkach metali −I (np. $NaH$).',
            'Tlen ma zwykle −II, w nadtlenkach −I (np. $H2O2$), a w $OF2$ +II.',
          ),
        ],
      },
      {
        heading: 'Dlaczego to nie to samo',
        blocks: [
          p('W cząsteczce azotu $N2$ atomy łączy potrójne wiązanie, więc wartościowość azotu wynosi III. Stopień utlenienia jest jednak równy 0, bo wspólne pary należą po równo do obu atomów.'),
          table('Wartościowość a stopień utlenienia węgla', ['Związek', 'Wartościowość węgla', 'Stopień utlenienia węgla'], ['$CH4$', 'IV', '−IV'], ['$CH3OH$', 'IV', '−II'], ['$CO2$', 'IV', '+IV']),
        ],
      },
      {
        heading: 'Zastosowanie w nazwach',
        blocks: [
          p('Jeżeli pierwiastek może występować na różnych stopniach utlenienia, wartość podajemy w nazwie cyfrą rzymską.'),
          list('$FeO$: tlenek żelaza(II)', '$Fe2O3$: tlenek żelaza(III)', '$H2SO4$: kwas siarkowy(VI)', '$KNO3$: azotan(V) potasu'),
        ],
      },
    ],
    definitions: [
      { term: 'Wartościowość', text: 'Liczba wiązań, które tworzy atom pierwiastka w danym związku.' },
      { term: 'Stopień utlenienia', text: 'Umowny ładunek atomu obliczony przy założeniu, że wszystkie wiązania są jonowe.' },
    ],
    examples: [
      {
        problem: 'Oblicz stopień utlenienia manganu w $KMnO4$.',
        steps: ['Potas ma +I, tlen −II, a mangan oznaczamy x.', 'Suma wynosi zero: 1 + x + 4 · (−2) = 0.', 'Stąd x = 7.'],
        answer: '+VII',
      },
      {
        problem: 'Oblicz stopień utlenienia chromu w jonie $Cr2O7^{2-}$.',
        steps: ['Suma równa się ładunkowi jonu: 2x + 7 · (−2) = −2.', '2x = 12, więc x = 6.'],
        answer: '+VI',
      },
    ],
    summary: [
      'Wartościowość to liczba wiązań i nie ma znaku.',
      'Stopień utlenienia jest umownym ładunkiem, więc ma znak lub wynosi 0.',
      'W cząsteczce suma stopni utlenienia to 0, w jonie równa się ładunkowi.',
      'Tlen ma zwykle −II, wodór +I, ale pamiętaj o nadtlenkach i wodorkach.',
    ],
  },

  'rownania-reakcji-chemicznych': {
    intro:
      'Równanie reakcji to najkrótszy opis przemiany: mówi, co reaguje, co powstaje i w jakich proporcjach. Kluczem jest jedna zasada: atomy nie znikają ani nie pojawiają się znikąd.',
    sections: [
      {
        heading: 'Jak czytać równanie',
        blocks: [
          p('Po lewej stronie strzałki zapisujemy **substraty**, po prawej **produkty**. Współczynniki podają stosunek liczby cząsteczek, a zarazem moli.'),
          eq(['N2 + 3 H2 -> 2 NH3', 'jedna cząsteczka azotu reaguje z trzema cząsteczkami wodoru i powstają dwie cząsteczki amoniaku']),
          p('Strzałka ↑ oznacza wydzielający się gaz, a ↓ osad. Nad strzałką reakcji zapisuje się warunki, np. temperaturę (T) lub katalizator.'),
        ],
      },
      {
        heading: 'Uzgadnianie krok po kroku',
        blocks: [
          steps(
            'Zapisz poprawne wzory wszystkich substratów i produktów.',
            'Policz atomy każdego pierwiastka po obu stronach.',
            'Dobieraj współczynniki. Zacznij od najbardziej złożonej cząsteczki, a wolne pierwiastki (np. $O2$) zostaw na koniec.',
            'Sprawdź bilans jeszcze raz.',
          ),
          note('Najczęstszy błąd', 'Nie wolno zmieniać indeksów we wzorach. Dopisanie dwójki w $H2O$ daje $H2O2$, czyli zupełnie inną substancję. Zmieniamy wyłącznie współczynniki.'),
        ],
      },
      {
        heading: 'Typy reakcji',
        blocks: [
          table(
            'Podstawowe typy reakcji',
            ['Typ', 'Schemat', 'Przykład'],
            ['synteza', 'A + B → AB', '$2 H2 + O2 -> 2 H2O$'],
            ['analiza (rozkład)', 'AB → A + B', '$CaCO3 ->[T] CaO + CO2$'],
            ['wymiana pojedyncza', 'A + BC → AC + B', '$Zn + 2 HCl -> ZnCl2 + H2$'],
            ['wymiana podwójna', 'AB + CD → AD + CB', '$AgNO3 + NaCl -> AgCl + NaNO3$'],
          ),
        ],
      },
      {
        heading: 'Efekt energetyczny',
        blocks: [
          p('Reakcje **egzotermiczne** oddają energię do otoczenia (ΔH < 0), np. spalanie. Reakcje **endotermiczne** pobierają ją z otoczenia (ΔH > 0), np. termiczny rozkład wapieni.'),
        ],
      },
    ],
    definitions: [
      { term: 'Prawo zachowania masy', text: 'W układzie zamkniętym łączna masa substratów równa się łącznej masie produktów.' },
      { term: 'Współczynnik stechiometryczny', text: 'Liczba przed wzorem w równaniu, określająca stosunek, w jakim substancje reagują i powstają.' },
      { term: 'Katalizator', text: 'Substancja, która przyspiesza reakcję, a po jej zakończeniu pozostaje niezużyta.' },
    ],
    examples: [
      {
        problem: 'Uzgodnij równanie: $Fe + O2$ → $Fe2O3$.',
        steps: ['Tlen: po lewej 2 atomy, po prawej 3. Najmniejsza wspólna wielokrotność to 6.', 'Wstawiamy 3 przed $O2$ i 2 przed $Fe2O3$.', 'Po prawej są teraz 4 atomy żelaza, więc wstawiamy 4 przed Fe.'],
        answer: '$4 Fe + 3 O2 -> 2 Fe2O3$',
      },
      {
        problem: 'Uzgodnij równanie całkowitego spalania propanu $C3H8$.',
        steps: ['Węgiel: 3 atomy, więc $3 CO2$.', 'Wodór: 8 atomów, więc $4 H2O$.', 'Tlen po prawej: 3 · 2 + 4 = 10 atomów, czyli $5 O2$.'],
        answer: '$C3H8 + 5 O2 -> 3 CO2 + 4 H2O$',
      },
    ],
    summary: [
      'Liczba atomów każdego pierwiastka musi być równa po obu stronach.',
      'Uzgadniamy współczynniki, nigdy indeksy.',
      'Cztery podstawowe typy to synteza, analiza, wymiana pojedyncza i podwójna.',
      'Reakcja egzotermiczna oddaje energię, endotermiczna ją pobiera.',
    ],
  },

  'mol-i-masa-molowa': {
    intro:
      'Atomów nie da się policzyć na palcach, ale można je zważyć. Mol łączy świat pojedynczych cząsteczek z gramami, które odczytujemy z wagi.',
    sections: [
      {
        heading: 'Czym jest mol',
        blocks: [
          p('Mol to jednostka **liczności materii**, podobnie jak tuzin jest jednostką „sztuk”. Jeden mol zawiera około $6,02 · 10^{23}$ drobin: atomów, cząsteczek lub jonów.'),
          p('Zawsze podawaj, o jakie drobiny chodzi. Mol cząsteczek $O2$ to dwa mole atomów tlenu.'),
        ],
      },
      {
        heading: 'Masa molowa',
        blocks: [
          p('**Masa molowa M** to masa jednego mola substancji wyrażona w g/mol. Liczbowo równa się masie atomowej lub cząsteczkowej w jednostkach u.'),
          eq(['M_{H2O} = 2 · 1 + 16 = 18 g/mol'], ['M_{H2SO4} = 2 · 1 + 32 + 4 · 16 = 98 g/mol'], ['M_{Ca(OH)2} = 40 + 2 · (16 + 1) = 74 g/mol', 'indeks za nawiasem mnoży wszystko, co w nawiasie']),
        ],
      },
      {
        heading: 'Objętość molowa gazów',
        blocks: [
          p('Zgodnie z prawem Avogadra jednakowe objętości różnych gazów, w tej samej temperaturze i pod tym samym ciśnieniem, zawierają tyle samo cząsteczek. W **warunkach normalnych** (0 °C, 1013 hPa) jeden mol gazu doskonałego zajmuje 22,4 dm³.'),
          note('Tylko dla gazów', 'Wartości 22,4 dm³/mol nie wolno używać dla cieczy i ciał stałych ani w innych warunkach. Mol ciekłej wody zajmuje zaledwie około 18 cm³. Dla dowolnych warunków stosujemy równanie Clapeyrona pV = nRT.'),
        ],
      },
      {
        heading: 'Mol jako centrum obliczeń',
        blocks: [p('Większość zadań rozwiążesz według jednego schematu: to, co znasz (masę, objętość lub liczbę cząsteczek), zamień na mole, a potem mole na to, czego szukasz.')],
      },
    ],
    definitions: [
      { term: 'Mol', text: 'Liczność materii zawierająca 6,02214076 · 10²³ drobin.' },
      { term: 'Stała Avogadra', text: 'Liczba drobin przypadająca na jeden mol: około 6,02 · 10²³ mol⁻¹.' },
      { term: 'Masa molowa', text: 'Masa jednego mola substancji, podawana w g/mol.' },
    ],
    formulas: [
      { expr: 'n = \\frac{m}{M}', text: 'liczba moli z masy; m – masa [g], M – masa molowa [g/mol]' },
      { expr: 'n = \\frac{N}{N_{A}}', text: 'liczba moli z liczby drobin' },
      { expr: 'n = \\frac{V}{22,4 dm³/mol}', text: 'liczba moli gazu w warunkach normalnych' },
    ],
    examples: [
      {
        problem: 'Ile moli i ile cząsteczek zawiera 9 g wody?',
        steps: ['Masa molowa wody: 18 g/mol.', '$n = \\frac{9 g}{18 g/mol} = 0,5$ mol.', 'N = 0,5 · 6,02 · 10²³ = 3,01 · 10²³.'],
        answer: '0,5 mola, czyli 3,01 · 10²³ cząsteczek.',
      },
      {
        problem: 'Jaką objętość w warunkach normalnych zajmuje 11 g dwutlenku węgla?',
        steps: ['Masa molowa $CO2$: 12 + 2 · 16 = 44 g/mol.', 'n = 11 : 44 = 0,25 mol.', 'V = 0,25 · 22,4 = 5,6 dm³.'],
        answer: '5,6 dm³',
      },
    ],
    summary: [
      'Mol to około 6,02 · 10²³ drobin.',
      'Masa molowa w g/mol ma tę samą wartość liczbową co masa cząsteczkowa w u.',
      'W warunkach normalnych mol gazu zajmuje 22,4 dm³.',
      'W obliczeniach najpierw przejdź na mole.',
    ],
  },
}

export default content
