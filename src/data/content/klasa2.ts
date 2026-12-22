import type { ContentMap } from '.'
import { eq, list, note, p, steps, table } from './blocks'

const content: ContentMap = {
  stechiometria: {
    intro:
      'Równanie reakcji działa jak przepis kulinarny: podaje proporcje. Stechiometria uczy, jak z tych proporcji obliczyć, ile substratu potrzeba i ile produktu powstanie.',
    sections: [
      {
        heading: 'Co mówi równanie',
        blocks: [
          p('Współczynniki określają **stosunek molowy**. To samo równanie można odczytać na trzy sposoby:'),
          table(
            'Interpretacja równania $2 H2 + O2 -> 2 H2O$',
            ['Wielkość', '$H2$', '$O2$', '$H2O$'],
            ['mole', '2 mol', '1 mol', '2 mol'],
            ['masa', '4 g', '32 g', '36 g'],
            ['objętość gazów (warunki normalne)', '44,8 dm³', '22,4 dm³', 'nie dotyczy (ciecz)'],
          ),
          p('Suma mas się zgadza: 4 g + 32 g = 36 g. Suma moli nie musi się zgadzać.'),
        ],
      },
      {
        heading: 'Schemat rozwiązywania zadań',
        blocks: [steps('Zapisz i uzgodnij równanie reakcji.', 'Zamień dane na mole.', 'Z proporcji współczynników oblicz mole szukanej substancji.', 'Przelicz mole na wymaganą jednostkę: gramy, dm³ lub liczbę cząsteczek.')],
      },
      {
        heading: 'Nadmiar i niedomiar',
        blocks: [
          p('Gdy podano ilości dwóch substratów, jeden z nich może skończyć się wcześniej. To substrat w **niedomiarze** i tylko on decyduje o ilości produktu. Drugi pozostaje w **nadmiarze**.'),
          note('Jak to szybko sprawdzić', 'Podziel liczbę moli każdego substratu przez jego współczynnik. Mniejszy wynik wskazuje substrat w niedomiarze.'),
        ],
      },
      {
        heading: 'Wydajność reakcji',
        blocks: [p('W praktyce powstaje zwykle mniej produktu, niż wynika z obliczeń. Przyczyną bywają reakcje uboczne, straty przy oczyszczaniu lub ustalenie się równowagi. Stosunek ilości otrzymanej do teoretycznej to **wydajność**.')],
      },
    ],
    definitions: [
      { term: 'Stechiometria', text: 'Dział chemii zajmujący się ilościowymi zależnościami między substratami i produktami.' },
      { term: 'Substrat w niedomiarze', text: 'Substrat, który zużyje się pierwszy i ogranicza ilość powstającego produktu.' },
    ],
    formulas: [{ expr: 'W = \\frac{m_{otrzymana}}{m_{teoretyczna}} · 100%', text: 'wydajność reakcji' }],
    examples: [
      {
        problem: 'Ile gramów tlenku magnezu powstanie po całkowitym spaleniu 12 g magnezu?',
        steps: ['Równanie: $2 Mg + O2 -> 2 MgO$.', 'n(Mg) = 12 : 24 = 0,5 mol.', 'Stosunek Mg : MgO wynosi 1 : 1, więc powstanie 0,5 mol MgO.', 'M(MgO) = 40 g/mol, więc m = 0,5 · 40 = 20 g.'],
        answer: '20 g tlenku magnezu',
      },
      {
        problem: 'Zmieszano 4 g wodoru i 16 g tlenu, po czym zaszła reakcja. Ile wody powstało i co zostało?',
        steps: ['Równanie: $2 H2 + O2 -> 2 H2O$.', '$n(H_{2})$ = 4 : 2 = 2 mol, $n(O_{2})$ = 16 : 32 = 0,5 mol.', '0,5 mol tlenu potrzebuje tylko 1 mol wodoru, więc tlen jest w niedomiarze.', 'Powstaje 1 mol wody, czyli 18 g. Zostaje 1 mol wodoru, czyli 2 g.'],
        answer: '18 g wody i 2 g nieprzereagowanego wodoru. Kontrola: 18 + 2 = 4 + 16.',
      },
      {
        problem: 'Z 50 g węglanu wapnia otrzymano 21 g tlenku wapnia. Oblicz wydajność.',
        steps: ['Równanie: $CaCO3 ->[T] CaO + CO2$.', '$n(CaCO_{3})$ = 50 : 100 = 0,5 mol.', 'Teoretycznie powinno powstać 0,5 mol CaO, czyli 0,5 · 56 = 28 g.', 'W = 21 : 28 · 100% = 75%.'],
        answer: '75%',
      },
    ],
    summary: [
      'Współczynniki to stosunek moli, a nie gramów.',
      'Przelicz dane na mole, skorzystaj z proporcji i wróć do szukanej jednostki.',
      'O ilości produktu decyduje substrat w niedomiarze.',
      'Wydajność to stosunek ilości otrzymanej do teoretycznej.',
    ],
  },

  'stezenia-roztworow': {
    intro: 'Czy herbata z dwiema łyżeczkami cukru jest „bardziej słodka” niż ta z jedną? Stężenie pozwala odpowiedzieć na takie pytanie liczbą.',
    sections: [
      {
        heading: 'Z czego składa się roztwór',
        blocks: [
          p('Roztwór to mieszanina jednorodna **substancji rozpuszczonej** i **rozpuszczalnika**. Masy się dodają:'),
          eq('m_{roztworu} = m_{substancji} + m_{rozpuszczalnika}'),
          note('Uwaga na objętości', 'Objętości przy mieszaniu nie muszą się sumować. W zadaniach szkolnych z rozcieńczonymi roztworami wodnymi często się to zakłada, ale jest to przybliżenie.'),
        ],
      },
      {
        heading: 'Stężenie procentowe',
        blocks: [p('**Stężenie procentowe (masowe)** podaje, ile gramów substancji znajduje się w 100 g roztworu. Roztwór 5-procentowy soli zawiera 5 g soli i 95 g wody w każdych 100 g.')],
      },
      {
        heading: 'Stężenie molowe',
        blocks: [
          p('**Stężenie molowe** podaje liczbę moli substancji w 1 dm³ **roztworu**, nie rozpuszczalnika. Jednostką jest mol/dm³.'),
          p('Do przeliczania stężeń potrzebna jest gęstość roztworu, ponieważ jedno stężenie odnosi się do masy, a drugie do objętości.'),
        ],
      },
      {
        heading: 'Rozcieńczanie i zatężanie',
        blocks: [
          p('Gdy dolewamy wody, ilość substancji rozpuszczonej się nie zmienia. To najważniejsza obserwacja w tego typu zadaniach.'),
          eq(['C1 · V1 = C2 · V2', 'liczba moli przed rozcieńczeniem i po nim jest taka sama']),
          p('Stężenie rośnie, gdy dodamy substancji lub odparujemy rozpuszczalnik.'),
        ],
      },
    ],
    definitions: [
      { term: 'Stężenie procentowe', text: 'Stosunek masy substancji rozpuszczonej do masy roztworu, wyrażony w procentach.' },
      { term: 'Stężenie molowe', text: 'Liczba moli substancji rozpuszczonej w 1 dm³ roztworu.' },
    ],
    formulas: [
      { expr: 'C_{p} = \\frac{m_{s}}{m_{r}} · 100%', text: 'stężenie procentowe' },
      { expr: 'C_{m} = \\frac{n}{V}', text: 'stężenie molowe; V – objętość roztworu w dm³' },
      { expr: 'C_{m} = \\frac{C_{p} · d}{100% · M}', text: 'przeliczanie stężeń; d – gęstość w g/dm³' },
    ],
    examples: [
      {
        problem: 'W 180 g wody rozpuszczono 20 g soli. Oblicz stężenie procentowe.',
        steps: ['Masa roztworu: 180 + 20 = 200 g.', '$C_{p}$ = 20 : 200 · 100% = 10%.'],
        answer: '10%',
      },
      {
        problem: 'Oblicz stężenie molowe roztworu, który w 250 cm³ zawiera 4 g NaOH.',
        steps: ['M(NaOH) = 23 + 16 + 1 = 40 g/mol, więc n = 4 : 40 = 0,1 mol.', 'V = 250 cm³ = 0,25 dm³.', '$C_{m}$ = 0,1 : 0,25 = 0,4 mol/dm³.'],
        answer: '0,4 mol/dm³',
      },
      {
        problem: 'Do jakiej objętości trzeba rozcieńczyć 100 cm³ roztworu o stężeniu 2 mol/dm³, aby uzyskać 0,5 mol/dm³?',
        steps: ['Korzystamy z zależności $C1 · V1 = C2 · V2$.', '$V2 = \\frac{2 · 100}{0,5} = 400$ cm³.'],
        answer: 'Do 400 cm³. Stężenie zmalało czterokrotnie, więc objętość wzrosła czterokrotnie.',
      },
    ],
    summary: [
      'Stężenie procentowe odnosi się do masy roztworu, molowe do jego objętości.',
      'Masa roztworu to suma mas substancji i rozpuszczalnika.',
      'Przy rozcieńczaniu liczba moli substancji się nie zmienia.',
      'Pamiętaj o zamianie cm³ na dm³ (1 dm³ = 1000 cm³).',
    ],
  },

  rozpuszczalnosc: {
    intro: 'Do szklanki herbaty nie wsypiesz dowolnej ilości cukru, bo w pewnym momencie zacznie opadać na dno. Ta granica to rozpuszczalność.',
    sections: [
      {
        heading: 'Roztwór nasycony i nienasycony',
        blocks: [
          p('**Rozpuszczalność** podaje, ile gramów substancji można maksymalnie rozpuścić w **100 g rozpuszczalnika** w danej temperaturze.'),
          list('**nienasycony**: można rozpuścić więcej substancji,', '**nasycony**: zawiera jej maksymalną ilość w danej temperaturze,', '**przesycony**: chwilowo zawiera więcej, jest nietrwały i łatwo krystalizuje.'),
          note('Nasycony nie znaczy stężony', 'Nasycony roztwór trudno rozpuszczalnego wodorotlenku wapnia jest bardzo rozcieńczony. Oba pojęcia opisują co innego.'),
        ],
      },
      {
        heading: 'Wpływ temperatury i ciśnienia',
        blocks: [
          list(
            'Rozpuszczalność większości **ciał stałych** rośnie z temperaturą. W przypadku $KNO3$ bardzo wyraźnie, a $NaCl$ prawie wcale.',
            'Rozpuszczalność **gazów** maleje, gdy temperatura rośnie, a zwiększa się wraz z ciśnieniem.',
          ),
          p('Dlatego ciepły napój gazowany szybciej traci bąbelki, a w nagrzanych jeziorach rybom może brakować tlenu.'),
          table('Przybliżona rozpuszczalność w wodzie [g/100 g wody]', ['Substancja', '20 °C', '60 °C'], ['$KNO3$', '32', '110'], ['$NaCl$', '36', '37']),
        ],
      },
      {
        heading: 'Podobne rozpuszcza podobne',
        blocks: [p('Substancje jonowe i polarne na ogół dobrze rozpuszczają się w rozpuszczalnikach polarnych, takich jak woda. Substancje niepolarne, np. tłuszcze czy jod, wolą rozpuszczalniki niepolarne. To reguła orientacyjna: wiele soli, np. $BaSO4$, praktycznie się w wodzie nie rozpuszcza.')],
      },
      {
        heading: 'Rodzaje mieszanin a wielkość cząstek',
        blocks: [
          table(
            'Podział układów według wielkości cząstek',
            ['Rodzaj', 'Rozmiar cząstek', 'Przykład'],
            ['roztwór właściwy', 'poniżej 1 nm', 'woda z solą'],
            ['koloid', 'od ok. 1 nm do 1 µm', 'mleko, białko jaja w wodzie'],
            ['zawiesina', 'powyżej ok. 1 µm', 'mąka w wodzie'],
          ),
          p('Koloidy rozpraszają światło. Wiązka przechodząca przez taki układ staje się widoczna. To **efekt Tyndalla**.'),
        ],
      },
    ],
    definitions: [
      { term: 'Rozpuszczalność', text: 'Maksymalna masa substancji, jaką można rozpuścić w 100 g rozpuszczalnika w danej temperaturze (i pod danym ciśnieniem), tworząc roztwór nasycony.' },
      { term: 'Krystalizacja', text: 'Wydzielanie się kryształów z roztworu, np. po ochłodzeniu lub odparowaniu rozpuszczalnika.' },
    ],
    formulas: [
      { expr: 'C_{p} = \\frac{R}{R + 100 g} · 100%', text: 'stężenie procentowe roztworu nasyconego; R – rozpuszczalność w gramach' },
      { expr: 'R = \\frac{C_{p} · 100 g}{100% - C_{p}}', text: 'rozpuszczalność ze stężenia roztworu nasyconego' },
    ],
    examples: [
      {
        problem: 'Rozpuszczalność soli wynosi 25 g na 100 g wody. Oblicz stężenie roztworu nasyconego.',
        steps: ['Masa roztworu: 100 + 25 = 125 g.', '$C_{p}$ = 25 : 125 · 100% = 20%.'],
        answer: '20%',
      },
      {
        problem: 'Nasycony w 60 °C roztwór $KNO3$, zawierający 100 g wody, ochłodzono do 20 °C. Ile soli wykrystalizuje?',
        steps: ['W 60 °C rozpuszczone jest 110 g soli.', 'W 20 °C w tej samej ilości wody zmieści się tylko 32 g.', '110 − 32 = 78 g.'],
        answer: 'Około 78 g',
      },
    ],
    summary: [
      'Rozpuszczalność odnosi się do 100 g rozpuszczalnika, a stężenie procentowe do 100 g roztworu.',
      'Ciała stałe na ogół lepiej rozpuszczają się na ciepło, a gazy na zimno.',
      'Punkt na krzywej rozpuszczalności to roztwór nasycony, pod krzywą nienasycony.',
      'Koloidy rozpoznasz po efekcie Tyndalla.',
    ],
  },

  'dysocjacja-elektrolityczna': {
    intro: 'Czysta woda prawie nie przewodzi prądu, a woda z solą już tak. Różnicę robią jony, które pojawiają się w roztworze dzięki dysocjacji.',
    sections: [
      {
        heading: 'Rozpad na jony',
        blocks: [
          p('**Dysocjacja elektrolityczna** to rozpad substancji na jony pod wpływem wody. Polarne cząsteczki wody otaczają jony i je stabilizują, czyli **hydratują**.'),
          eq(['HCl -> H^{+} + Cl^{-}', 'kwas'], ['NaOH -> Na^{+} + OH^{-}', 'zasada'], ['Al2(SO4)3 -> 2 Al^{3+} + 3 SO4^{2-}', 'sól']),
          p('W rzeczywistości jon $H^{+}$ łączy się z cząsteczką wody, tworząc jon oksoniowy $H3O^{+}$. W uproszczonych równaniach często zapisujemy po prostu $H^{+}$.'),
        ],
      },
      {
        heading: 'Elektrolity mocne i słabe',
        blocks: [
          p('**Elektrolity mocne** dysocjują praktycznie całkowicie. W przypadku **słabych** ustala się równowaga między jonami i cząsteczkami, co zaznaczamy podwójną strzałką.'),
          eq(['CH3COOH <=> CH3COO^{-} + H^{+}', 'słaby kwas octowy']),
          table(
            'Przykłady elektrolitów',
            ['Rodzaj', 'Mocne', 'Słabe'],
            ['Kwasy', '$HCl$, $HNO3$, $H2SO4$, $HBr$, $HI$', '$H2S$, $H2SO3$, $CH3COOH$, $H2CO3$'],
            ['Zasady', '$NaOH$, $KOH$, $Ca(OH)2$, $Ba(OH)2$', 'wodny roztwór $NH3$'],
            ['Sole', 'niemal wszystkie rozpuszczalne', 'nieliczne wyjątki'],
          ),
        ],
      },
      {
        heading: 'Dysocjacja stopniowa',
        blocks: [
          p('Kwasy wieloprotonowe oddają protony etapami, a każdy następny etap zachodzi trudniej:'),
          eq(['H2S <=> H^{+} + HS^{-}', 'etap I'], ['HS^{-} <=> H^{+} + S^{2-}', 'etap II, znacznie słabszy']),
        ],
      },
      {
        heading: 'Odczyn i pH',
        blocks: [
          p('O odczynie decyduje przewaga jonów $H^{+}$ lub $OH^{-}$. W temperaturze 25 °C:'),
          table('Skala pH i barwy wskaźników (25 °C)', ['Odczyn', 'pH', 'Papierek uniwersalny', 'Fenoloftaleina'], ['kwasowy', 'poniżej 7', 'czerwony lub pomarańczowy', 'bezbarwna'], ['obojętny', '7', 'żółty', 'bezbarwna'], ['zasadowy', 'powyżej 7', 'zielony lub niebieski', 'malinowa (od pH ok. 8,2)']),
          note('Skala jest logarytmiczna', 'Spadek pH o 1 oznacza dziesięciokrotny wzrost stężenia jonów wodorowych. Roztwór o pH 3 ma ich 100 razy więcej niż roztwór o pH 5.'),
        ],
      },
    ],
    definitions: [
      { term: 'Elektrolit', text: 'Substancja, która po rozpuszczeniu w wodzie lub stopieniu przewodzi prąd dzięki obecności jonów.' },
      { term: 'Stopień dysocjacji α', text: 'Stosunek liczby cząsteczek zdysocjowanych do liczby cząsteczek wprowadzonych do roztworu.' },
      { term: 'pH', text: 'Ujemny logarytm dziesiętny ze stężenia jonów wodorowych wyrażonego w mol/dm³.' },
    ],
    formulas: [
      { expr: 'α = \\frac{n_{zdys}}{n_{całk}} · 100%', text: 'stopień dysocjacji' },
      { expr: 'pH = -log[H^{+}]', text: 'definicja pH' },
      { expr: '[H^{+}] · [OH^{-}] = 10^{-14}', text: 'iloczyn jonowy wody w 25 °C (stężenia w mol/dm³)' },
    ],
    examples: [
      {
        problem: 'Oblicz pH kwasu solnego o stężeniu 0,01 mol/dm³.',
        steps: ['HCl jest mocnym kwasem, więc $[H^{+}]$ = 0,01 = $10^{-2}$ mol/dm³.', 'pH = −log $10^{-2}$ = 2.'],
        answer: 'pH = 2',
      },
      {
        problem: 'W roztworze słabego kwasu o stężeniu 0,1 mol/dm³ stężenie jonów $H^{+}$ wynosi 0,002 mol/dm³. Kwas jest jednoprotonowy. Oblicz stopień dysocjacji.',
        steps: ['α = 0,002 : 0,1 · 100%.', 'α = 2%.'],
        answer: '2%, czyli na 100 cząsteczek dysocjują średnio 2.',
      },
    ],
    summary: [
      'Kwasy dysocjują na kationy wodoru i aniony reszty kwasowej, zasady na kationy metalu i aniony wodorotlenkowe.',
      'Sole dysocjują na kationy metalu (lub amonu) i aniony reszty kwasowej.',
      'Mocne elektrolity dysocjują całkowicie, w słabych ustala się równowaga.',
      'pH poniżej 7 oznacza odczyn kwasowy, powyżej 7 zasadowy (25 °C).',
    ],
  },

  kwasy: {
    intro: 'Kwaśny smak cytryny, ocet w kuchni, kwas w żołądku. Kwasy są wszędzie, a łączy je jedno: w wodzie dostarczają jonów wodorowych.',
    sections: [
      {
        heading: 'Budowa i podział',
        blocks: [
          p('Cząsteczka kwasu nieorganicznego składa się z atomów wodoru i **reszty kwasowej**. Wartościowość reszty równa się liczbie atomów wodoru, które może oddać kwas.'),
          table(
            'Najważniejsze kwasy',
            ['Wzór', 'Nazwa', 'Reszta kwasowa', 'Moc'],
            ['$HCl$', 'chlorowodorowy (solny)', '$Cl^{-}$ chlorek', 'mocny'],
            ['$H2S$', 'siarkowodorowy', '$S^{2-}$ siarczek', 'słaby'],
            ['$HNO3$', 'azotowy(V)', '$NO3^{-}$ azotan(V)', 'mocny'],
            ['$H2SO4$', 'siarkowy(VI)', '$SO4^{2-}$ siarczan(VI)', 'mocny'],
            ['$H2SO3$', 'siarkowy(IV)', '$SO3^{2-}$ siarczan(IV)', 'słaby'],
            ['$H3PO4$', 'fosforowy(V)', '$PO4^{3-}$ fosforan(V)', 'średniej mocy'],
            ['$H2CO3$', 'węglowy', '$CO3^{2-}$ węglan', 'słaby, nietrwały'],
          ),
        ],
      },
      {
        heading: 'Jak powstają kwasy',
        blocks: [
          p('Kwasy **tlenowe** powstają zwykle w reakcji tlenku kwasowego z wodą. Kwasy **beztlenowe** to wodne roztwory gazowych wodorków niemetali.'),
          eq(['SO3 + H2O -> H2SO4'], ['P4O10 + 6 H2O -> 4 H3PO4'], ['H2 + Cl2 -> 2 HCl', 'powstały chlorowodór rozpuszcza się w wodzie, dając kwas solny']),
        ],
      },
      {
        heading: 'Typowe reakcje',
        blocks: [
          eq(
            ['Zn + 2 HCl -> ZnCl2 + H2↑', 'z metalem aktywniejszym od wodoru'],
            ['CuO + H2SO4 -> CuSO4 + H2O', 'z tlenkiem metalu'],
            ['NaOH + HNO3 -> NaNO3 + H2O', 'z zasadą (zobojętnianie)'],
            ['CaCO3 + 2 HCl -> CaCl2 + H2O + CO2↑', 'z węglanem: mocniejszy kwas wypiera słabszy'],
          ),
          note('A miedź?', 'Miedź jest mniej aktywna od wodoru i nie reaguje z kwasem solnym. Reaguje natomiast z kwasami utleniającymi, np. z azotowym(V), ale wtedy zamiast wodoru wydzielają się tlenki azotu.'),
        ],
      },
      {
        heading: 'Kwasy w środowisku',
        blocks: [
          p('Tlenki siarki i azotu ze spalania paliw reagują z wodą w atmosferze i tworzą **kwaśne opady**. Niszczą one roślinność, zakwaszają gleby i jeziora oraz rozpuszczają wapienne budowle.'),
          note('Zasada bezpieczeństwa', 'Stężonego kwasu nie rozcieńcza się, wlewając do niego wodę. Zawsze postępuje się odwrotnie: kwas dodaje się powoli do wody, bo wydziela się dużo ciepła. Z kwasami pracuj tylko pod opieką nauczyciela.'),
        ],
      },
    ],
    definitions: [
      { term: 'Kwas według Arrheniusa', text: 'Substancja, która w wodzie dysocjuje na kationy wodoru i aniony reszty kwasowej.' },
      { term: 'Kwas według Brønsteda', text: 'Drobina (cząsteczka lub jon) oddająca proton.' },
      { term: 'Tlenek kwasowy', text: 'Tlenek, który reaguje z zasadami, tworząc sól i wodę. Zwykle jest to tlenek niemetalu.' },
    ],
    examples: [
      {
        problem: 'Jaki gaz wydziela się w reakcji magnezu z rozcieńczonym kwasem siarkowym(VI)? Zapisz równanie.',
        steps: ['Magnez jest aktywniejszy od wodoru, więc go wypiera.', 'Powstają sól, czyli siarczan(VI) magnezu, oraz wodór.'],
        answer: '$Mg + H2SO4 -> MgSO4 + H2↑$, wydziela się wodór.',
      },
      {
        problem: 'Jaką objętość kwasu solnego o stężeniu 0,2 mol/dm³ zobojętni 0,05 mol NaOH?',
        steps: ['Równanie: $HCl + NaOH -> NaCl + H2O$, stosunek 1 : 1.', 'Potrzeba 0,05 mol HCl.', 'V = 0,05 : 0,2 = 0,25 dm³.'],
        answer: '250 cm³',
      },
    ],
    summary: [
      'Kwas to atomy wodoru i reszta kwasowa, a w wodzie jest źródłem jonów wodorowych.',
      'Typowe reakcje zachodzą z aktywnymi metalami, tlenkami metali, wodorotlenkami i solami słabszych kwasów.',
      'Moc kwasu to nie to samo co jego stężenie.',
      'Podczas rozcieńczania zawsze dodajemy kwas do wody.',
    ],
  },

  zasady: {
    intro: 'Mydło, środek do udrażniania rur i woda wapienna mają wspólną cechę: odczyn zasadowy. Zobacz, skąd się bierze i jak reagują zasady.',
    sections: [
      {
        heading: 'Wodorotlenek a zasada',
        blocks: [
          p('**Wodorotlenki** zawierają jony lub grupy $OH^{-}$ związane z metalem. **Zasadami** w sensie Arrheniusa nazywamy te, które rozpuszczają się w wodzie i dysocjują. Każda zasada tego typu jest wodorotlenkiem, ale nie każdy wodorotlenek jest zasadą, np. $Cu(OH)2$ jest praktycznie nierozpuszczalny.'),
          p('Istnieją też zasady bez grupy OH we wzorze. Amoniak przyjmuje proton od wody i w ten sposób tworzy jony wodorotlenkowe:'),
          eq('NH3 + H2O <=> NH4^{+} + OH^{-}'),
        ],
      },
      {
        heading: 'Otrzymywanie',
        blocks: [
          eq(
            ['2 Na + 2 H2O -> 2 NaOH + H2↑', 'aktywny metal i woda'],
            ['CaO + H2O -> Ca(OH)2', 'tlenek litowca lub berylowca (bez berylu) i woda; to „gaszenie wapna”'],
            ['CuSO4 + 2 NaOH -> Cu(OH)2↓ + Na2SO4', 'wodorotlenki trudno rozpuszczalne strąca się z roztworów soli'],
          ),
        ],
      },
      {
        heading: 'Typowe reakcje',
        blocks: [
          eq(
            ['KOH + HCl -> KCl + H2O', 'z kwasem'],
            ['Ca(OH)2 + CO2 -> CaCO3↓ + H2O', 'z tlenkiem kwasowym; w ten sposób wykrywa się dwutlenek węgla'],
            ['Cu(OH)2 ->[T] CuO + H2O', 'trudno rozpuszczalne wodorotlenki rozkładają się po ogrzaniu'],
          ),
        ],
      },
      {
        heading: 'Wodorotlenki amfoteryczne',
        blocks: [
          p('Niektóre wodorotlenki, np. $Al(OH)3$, $Zn(OH)2$ i $Cr(OH)3$, reagują **zarówno z kwasami, jak i z mocnymi zasadami**.'),
          eq(['Al(OH)3 + 3 HCl -> AlCl3 + 3 H2O', 'zachowuje się jak zasada'], ['Al(OH)3 + NaOH -> Na[Al(OH)4]', 'zachowuje się jak kwas; powstaje tetrahydroksoglinian sodu']),
          note('Jak to rozpoznać w doświadczeniu?', 'Osad wodorotlenku amfoterycznego roztwarza się w obu probówkach: po dodaniu kwasu i po dodaniu nadmiaru mocnej zasady.'),
        ],
      },
    ],
    definitions: [
      { term: 'Zasada według Arrheniusa', text: 'Substancja, która w wodzie dysocjuje na kationy metalu i aniony wodorotlenkowe.' },
      { term: 'Zasada według Brønsteda', text: 'Drobina przyjmująca proton.' },
      { term: 'Amfoteryczność', text: 'Zdolność do reagowania zarówno z kwasami, jak i z zasadami.' },
    ],
    examples: [
      {
        problem: 'Jak odróżnić doświadczalnie $Mg(OH)2$ od $Zn(OH)2$?',
        steps: ['Oba są białymi osadami i oba reagują z kwasami, więc kwas nic nie rozstrzygnie.', '$Zn(OH)2$ jest amfoteryczny, a $Mg(OH)2$ ma charakter zasadowy.', 'Dodajemy nadmiar roztworu NaOH do obu próbek.'],
        answer: 'Osad $Zn(OH)2$ roztworzy się w nadmiarze zasady, a $Mg(OH)2$ pozostanie bez zmian.',
      },
      {
        problem: 'Oblicz pH roztworu NaOH o stężeniu 0,001 mol/dm³ (25 °C).',
        steps: ['$[OH^{-}] = 10^{-3}$ mol/dm³, więc pOH = 3.', 'pH = 14 − 3 = 11.'],
        answer: 'pH = 11',
      },
    ],
    summary: [
      'Zasady to rozpuszczalne wodorotlenki, ale zasadą jest też amoniak.',
      'Zasady zmieniają barwę fenoloftaleiny na malinową.',
      'Wodorotlenki amfoteryczne reagują z kwasami i z mocnymi zasadami.',
      'pH + pOH = 14 w temperaturze 25 °C.',
    ],
  },

  sole: {
    intro: 'Sól kuchenna to tylko jedna z tysięcy soli. Należą do nich także kreda, gips, saletra i soda oczyszczona, a większość z nich można otrzymać kilkoma sposobami.',
    sections: [
      {
        heading: 'Budowa i nazwy',
        blocks: [
          p('Sól składa się z **kationów metalu** (lub kationów amonu $NH4^{+}$) i **anionów reszty kwasowej**. Wzór układamy tak, by ładunki się równoważyły.'),
          table(
            'Przykłady soli',
            ['Wzór', 'Nazwa', 'Gdzie występuje'],
            ['$NaCl$', 'chlorek sodu', 'sól kuchenna'],
            ['$CaCO3$', 'węglan wapnia', 'wapień, kreda, marmur'],
            ['$NaHCO3$', 'wodorowęglan sodu', 'soda oczyszczona'],
            ['$KNO3$', 'azotan(V) potasu', 'nawozy'],
            ['$Fe2(SO4)3$', 'siarczan(VI) żelaza(III)', 'oczyszczanie wody'],
          ),
          p('**Wodorosole**, np. $NaHCO3$, powstają, gdy tylko część atomów wodoru w kwasie zostanie zastąpiona metalem.'),
        ],
      },
      {
        heading: 'Najważniejsze metody otrzymywania',
        blocks: [
          eq(
            ['NaOH + HCl -> NaCl + H2O', 'kwas + zasada'],
            ['MgO + 2 HCl -> MgCl2 + H2O', 'tlenek metalu + kwas'],
            ['Fe + H2SO4 -> FeSO4 + H2↑', 'aktywny metal + kwas (rozcieńczony)'],
            ['2 NaOH + CO2 -> Na2CO3 + H2O', 'zasada + tlenek kwasowy'],
            ['CaO + SO3 -> CaSO4', 'tlenek zasadowy + tlenek kwasowy'],
            ['2 Fe + 3 Cl2 -> 2 FeCl3', 'metal + niemetal (sole kwasów beztlenowych)'],
            ['BaCl2 + Na2SO4 -> BaSO4↓ + 2 NaCl', 'sól + sól (jeśli powstaje osad)'],
          ),
        ],
      },
      {
        heading: 'Wypieranie metali',
        blocks: [
          p('Metal aktywniejszy wypiera z roztworu soli metal mniej aktywny. O kolejności decyduje szereg aktywności metali.'),
          eq(['Fe + CuSO4 -> FeSO4 + Cu', 'na żelaznym gwoździu osadza się miedź']),
          p('Reakcja odwrotna nie zachodzi: miedź nie wyprze żelaza z roztworu jego soli.'),
        ],
      },
      {
        heading: 'Hydraty',
        blocks: [
          p('**Hydraty** zawierają w krysztale cząsteczki wody w stałym stosunku do soli. Niebieski $CuSO4·5H2O$ po ogrzaniu traci wodę i staje się biały.'),
          eq(['CuSO4·5H2O ->[T] CuSO4 + 5 H2O'], ['2 (CaSO4·2H2O) ->[T] (CaSO4)2·H2O + 3 H2O', 'z gipsu krystalicznego powstaje gips palony']),
        ],
      },
    ],
    definitions: [
      { term: 'Sól', text: 'Związek zbudowany z kationów metalu lub amonu i anionów reszty kwasowej.' },
      { term: 'Hydrat', text: 'Związek zawierający w sieci krystalicznej cząsteczki wody w określonym stosunku.' },
      { term: 'Reakcja zobojętniania', text: 'Reakcja kwasu z zasadą, w której jony wodorowe łączą się z wodorotlenkowymi w cząsteczki wody.' },
    ],
    examples: [
      {
        problem: 'Ułóż wzór siarczanu(VI) glinu.',
        steps: ['Jony: $Al^{3+}$ i $SO4^{2-}$.', 'Najmniejsza wspólna wielokrotność 3 i 2 to 6. Potrzeba 2 kationów i 3 anionów.'],
        answer: '$Al2(SO4)3$',
      },
      {
        problem: 'Oblicz zawartość procentową wody w $CuSO4·5H2O$.',
        steps: ['$M(CuSO_{4})$ = 64 + 32 + 4 · 16 = 160 g/mol.', 'Masa wody: 5 · 18 = 90 g. Masa hydratu: 250 g.', '90 : 250 · 100% = 36%.'],
        answer: '36% masy hydratu stanowi woda.',
      },
    ],
    summary: [
      'Sól to kation metalu (lub amonu) i anion reszty kwasowej.',
      'Sól otrzymasz m.in. z kwasu i zasady, tlenku i kwasu albo metalu i kwasu.',
      'Aktywniejszy metal wypiera mniej aktywny z roztworu jego soli.',
      'Hydraty zawierają wodę wbudowaną w kryształ.',
    ],
  },

  'reakcje-jonowe': {
    intro: 'W roztworze elektrolitów reagują jony, a nie całe „cząsteczki” soli. Skrócony zapis jonowy pokazuje, co naprawdę się dzieje, i pomija widzów.',
    sections: [
      {
        heading: 'Trzy zapisy tej samej reakcji',
        blocks: [
          eq(
            ['AgNO3 + NaCl -> AgCl↓ + NaNO3', 'cząsteczkowy'],
            ['Ag^{+} + NO3^{-} + Na^{+} + Cl^{-} -> AgCl↓ + Na^{+} + NO3^{-}', 'jonowy pełny'],
            ['Ag^{+} + Cl^{-} -> AgCl↓', 'jonowy skrócony'],
          ),
          p('Na jony rozpisujemy mocne, rozpuszczalne elektrolity. W postaci cząsteczkowej zostają: **osady, gazy, słabe elektrolity i woda**.'),
        ],
      },
      {
        heading: 'Kiedy reakcja zachodzi',
        blocks: [
          p('Reakcja wymiany w roztworze zachodzi, gdy jony zostają z niego „usunięte”, czyli powstaje:'),
          list('trudno rozpuszczalny osad,', 'gaz,', 'słabo zdysocjowana substancja, np. woda.'),
          eq(['H^{+} + OH^{-} -> H2O', 'istota zobojętniania mocnego kwasu mocną zasadą'], ['CO3^{2-} + 2 H^{+} -> H2O + CO2↑', 'węglany z kwasami'], ['Ba^{2+} + SO4^{2-} -> BaSO4↓', 'wykrywanie jonów siarczanowych(VI)']),
        ],
      },
      {
        heading: 'Jak korzystać z tabeli rozpuszczalności',
        blocks: [
          steps('Wypisz wszystkie jony obecne w roztworze.', 'Ułóż możliwe nowe pary kation–anion.', 'Sprawdź w tabeli, czy któraś para tworzy osad.', 'Jeśli żadna i nie powstaje gaz ani woda, reakcja nie zachodzi.'),
          p('Warto pamiętać, że wszystkie azotany(V) oraz typowe sole sodu, potasu i amonu są dobrze rozpuszczalne.'),
        ],
      },
      {
        heading: 'Hydroliza soli',
        blocks: [
          p('Roztwory niektórych soli nie są obojętne, ponieważ jony pochodzące od słabego kwasu lub słabej zasady reagują z wodą.'),
          table(
            'Odczyn roztworów soli',
            ['Sól pochodzi od', 'Przykład', 'Odczyn'],
            ['mocnego kwasu i mocnej zasady', '$NaCl$', 'obojętny (brak hydrolizy)'],
            ['mocnego kwasu i słabej zasady', '$NH4Cl$', 'kwasowy'],
            ['słabego kwasu i mocnej zasady', '$Na2CO3$', 'zasadowy'],
            ['słabego kwasu i słabej zasady', '$CH3COONH4$', 'zbliżony do obojętnego, zależy od mocy obu'],
          ),
          eq(['NH4^{+} + H2O <=> NH3 + H3O^{+}', 'hydroliza kationowa'], ['CO3^{2-} + H2O <=> HCO3^{-} + OH^{-}', 'hydroliza anionowa']),
          note('Skrót myślowy', 'O odczynie decyduje mocniejszy „rodzic” soli: mocny kwas daje odczyn kwasowy, mocna zasada zasadowy.'),
        ],
      },
    ],
    definitions: [
      { term: 'Zapis jonowy skrócony', text: 'Równanie zawierające tylko te jony i cząsteczki, które rzeczywiście biorą udział w przemianie.' },
      { term: 'Hydroliza soli', text: 'Reakcja jonów soli z wodą, w wyniku której odczyn roztworu może stać się kwasowy lub zasadowy.' },
    ],
    examples: [
      {
        problem: 'Zapisz równanie jonowe skrócone reakcji chlorku żelaza(III) z wodorotlenkiem sodu.',
        steps: ['Cząsteczkowo: $FeCl3 + 3 NaOH -> Fe(OH)3↓ + 3 NaCl$.', 'NaCl jest rozpuszczalny, więc jony $Na^{+}$ i $Cl^{-}$ się skracają.'],
        answer: '$Fe^{3+} + 3 OH^{-} -> Fe(OH)3↓$ (brunatny osad)',
      },
      {
        problem: 'Czy po zmieszaniu roztworów $KNO3$ i $NaCl$ zajdzie reakcja?',
        steps: ['Możliwe nowe pary: KCl i $NaNO3$.', 'Obie sole są dobrze rozpuszczalne, nie powstaje gaz ani woda.'],
        answer: 'Nie. W roztworze pozostaną cztery rodzaje jonów.',
      },
    ],
    summary: [
      'Na jony rozpisujemy tylko mocne, rozpuszczalne elektrolity.',
      'Reakcję napędza powstanie osadu, gazu lub słabego elektrolitu.',
      'W zapisie skróconym muszą zgadzać się atomy i ładunki.',
      'Sól słabego kwasu i mocnej zasady daje odczyn zasadowy, a mocnego kwasu i słabej zasady kwasowy.',
    ],
  },
}

export default content
