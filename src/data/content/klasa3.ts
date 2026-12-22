import type { ContentMap } from '.'
import { eq, list, note, p, steps, table } from './blocks'

const content: ContentMap = {
  'reakcje-utleniania-i-redukcji': {
    intro: 'Rdza, bateria, oddychanie, spalanie. Za tymi procesami stoi ten sam mechanizm: elektrony przechodzą od jednych atomów do drugich.',
    sections: [
      {
        heading: 'Utlenianie i redukcja',
        blocks: [
          p('**Utlenianie** to oddawanie elektronów (stopień utlenienia rośnie). **Redukcja** to ich przyjmowanie (stopień utlenienia maleje). Oba procesy zawsze zachodzą jednocześnie.'),
          eq(['Zn -> Zn^{2+} + 2 e^{-}', 'utlenianie: 0 → +II'], ['Cu^{2+} + 2 e^{-} -> Cu', 'redukcja: +II → 0'], ['Zn + Cu^{2+} -> Zn^{2+} + Cu', 'suma obu procesów']),
          note('Kto jest kim?', 'Reduktor oddaje elektrony i sam się utlenia. Utleniacz przyjmuje elektrony i sam się redukuje. W przykładzie powyżej reduktorem jest cynk, a utleniaczem jony miedzi(II).'),
        ],
      },
      {
        heading: 'Jak rozpoznać reakcję redoks',
        blocks: [
          p('Oblicz stopnie utlenienia po obu stronach. Jeśli jakikolwiek się zmienia, to reakcja redoks. Reakcje zobojętniania i typowe strącanie osadów nimi **nie są**.'),
          p('Szczególny przypadek to **dysproporcjonowanie**: atomy tego samego pierwiastka jednocześnie się utleniają i redukują.'),
          eq(['2 H2O2 -> 2 H2O + O2↑', 'tlen przechodzi z −I na −II i na 0']),
        ],
      },
      {
        heading: 'Bilans elektronowy',
        blocks: [
          steps(
            'Ustal stopnie utlenienia i znajdź pierwiastki, które je zmieniają.',
            'Zapisz równania połówkowe utleniania i redukcji.',
            'Pomnóż je tak, by liczba oddanych i pobranych elektronów była równa.',
            'Przenieś współczynniki do równania i uzgodnij pozostałe atomy.',
            'W zapisie jonowym sprawdź także sumę ładunków.',
          ),
        ],
      },
      {
        heading: 'Wpływ środowiska: jon manganianowy(VII)',
        blocks: [
          p('Produkt redukcji fioletowego jonu $MnO4^{-}$ zależy od odczynu roztworu:'),
          table(
            'Produkty redukcji jonu $MnO4^{-}$',
            ['Środowisko', 'Produkt', 'Obserwacja'],
            ['kwasowe', '$Mn^{2+}$ (+II)', 'odbarwienie roztworu'],
            ['obojętne', '$MnO2$ (+IV)', 'brunatny osad'],
            ['silnie zasadowe', '$MnO4^{2-}$ (+VI)', 'zielone zabarwienie'],
          ),
        ],
      },
    ],
    definitions: [
      { term: 'Utleniacz', text: 'Drobina przyjmująca elektrony. Jej atomy obniżają stopień utlenienia.' },
      { term: 'Reduktor', text: 'Drobina oddająca elektrony. Jej atomy podwyższają stopień utlenienia.' },
      { term: 'Dysproporcjonowanie', text: 'Reakcja, w której ten sam pierwiastek pełni funkcję utleniacza i reduktora.' },
    ],
    examples: [
      {
        problem: 'Uzgodnij reakcję miedzi z rozcieńczonym kwasem azotowym(V), w której powstają $Cu(NO3)2$, $NO$ i $H2O$.',
        steps: [
          'Miedź: 0 → +II, oddaje 2 elektrony. Azot: +V → +II, przyjmuje 3 elektrony.',
          'Najmniejsza wspólna wielokrotność to 6, więc bierzemy 3 Cu i 2 NO.',
          'W 3 cząsteczkach $Cu(NO3)2$ jest 6 atomów azotu, które nie zmieniły stopnia utlenienia. Razem: 6 + 2 = 8 $HNO3$.',
          'Wodór: 8 atomów daje 4 cząsteczki wody.',
        ],
        answer: '$3 Cu + 8 HNO3 -> 3 Cu(NO3)2 + 2 NO + 4 H2O$',
      },
      {
        problem: 'Uzgodnij w formie jonowej reakcję jonów $MnO4^{-}$ z $Fe^{2+}$ w środowisku kwasowym.',
        steps: [
          'Redukcja: $MnO4^{-} + 8 H^{+} + 5 e^{-} -> Mn^{2+} + 4 H2O$.',
          'Utlenianie: $Fe^{2+} -> Fe^{3+} + e^{-}$, mnożymy przez 5.',
          'Ładunek po lewej: −1 + 8 + 10 = +17. Po prawej: +2 + 15 = +17.',
        ],
        answer: '$MnO4^{-} + 5 Fe^{2+} + 8 H^{+} -> Mn^{2+} + 5 Fe^{3+} + 4 H2O$',
      },
    ],
    summary: [
      'Utlenianie to oddawanie elektronów, redukcja to ich przyjmowanie.',
      'Reduktor się utlenia, a utleniacz się redukuje.',
      'Liczba elektronów oddanych równa się liczbie przyjętych.',
      'Produkt redukcji manganianu(VII) zależy od środowiska.',
    ],
  },

  elektrochemia: {
    intro: 'Skoro w reakcjach redoks elektrony wędrują, można je skierować przez przewód i uzyskać prąd. Można też postąpić odwrotnie i prądem wymusić reakcję.',
    sections: [
      {
        heading: 'Szereg napięciowy',
        blocks: [
          p('**Potencjał standardowy** E° mierzymy względem elektrody wodorowej, której przypisano 0 V. Im niższy potencjał, tym łatwiej metal oddaje elektrony.'),
          table(
            'Wybrane potencjały standardowe (25 °C)',
            ['Półogniwo', 'E° [V]'],
            ['$Mg^{2+}/Mg$', '−2,37'],
            ['$Zn^{2+}/Zn$', '−0,76'],
            ['$Fe^{2+}/Fe$', '−0,44'],
            ['$2H^{+}/H_{2}$', '0,00'],
            ['$Cu^{2+}/Cu$', '+0,34'],
            ['$Ag^{+}/Ag$', '+0,80'],
          ),
          p('Metale o ujemnym potencjale wypierają wodór z kwasów nieutleniających, np. solnego. Miedź i srebro tego nie robią. Glin i chrom mogą reagować opornie, bo chroni je warstwa tlenku.'),
        ],
      },
      {
        heading: 'Ogniwo galwaniczne',
        blocks: [
          p('Ogniwo zamienia energię chemiczną na elektryczną. W **ogniwie Daniella** blaszka cynkowa jest zanurzona w roztworze jonów $Zn^{2+}$, a miedziana w roztworze $Cu^{2+}$. Roztwory łączy klucz elektrolityczny.'),
          eq(['Zn -> Zn^{2+} + 2 e^{-}', 'anoda (−): utlenianie'], ['Cu^{2+} + 2 e^{-} -> Cu', 'katoda (+): redukcja']),
          p('Schemat zapisujemy od anody do katody: $Zn | Zn^{2+} || Cu^{2+} | Cu$. Elektrony płyną przewodem od cynku do miedzi.'),
          note('Jak zapamiętać?', 'Na anodzie zawsze zachodzi utlenianie, a na katodzie redukcja, i w ogniwie, i w elektrolizerze. Zmieniają się tylko znaki: w ogniwie anoda jest ujemna, w elektrolizerze dodatnia.'),
        ],
      },
      {
        heading: 'Elektroliza',
        blocks: [
          p('**Elektroliza** to reakcje wymuszone przepływem prądu stałego. Kationy wędrują do katody, aniony do anody. W roztworach wodnych z jonami konkuruje woda.'),
          list('Na **katodzie** jony metali aktywnych (do glinu włącznie) nie ulegają redukcji w roztworze wodnym, wydziela się wodór.', 'Na **anodzie** (obojętnej) z roztworów soli kwasów tlenowych wydziela się tlen, a ze stężonych roztworów chlorków chlor.'),
          eq(['CuCl2 -> Cu + Cl2↑', 'elektroliza roztworu chlorku miedzi(II)'], ['2 NaCl + 2 H2O -> 2 NaOH + H2↑ + Cl2↑', 'elektroliza solanki']),
        ],
      },
      {
        heading: 'Korozja',
        blocks: [
          p('Rdzewienie żelaza to proces elektrochemiczny. Na wilgotnej powierzchni powstają mikroogniwa:'),
          eq(['Fe -> Fe^{2+} + 2 e^{-}', 'utlenianie żelaza'], ['O2 + 2 H2O + 4 e^{-} -> 4 OH^{-}', 'redukcja tlenu']),
          p('Żelazo chroni się powłokami (farba, cyna, cynk) lub **protektorem** z aktywniejszego metalu, np. magnezu, który koroduje zamiast niego.'),
        ],
      },
    ],
    definitions: [
      { term: 'Anoda', text: 'Elektroda, na której zachodzi utlenianie.' },
      { term: 'Katoda', text: 'Elektroda, na której zachodzi redukcja.' },
      { term: 'SEM ogniwa', text: 'Siła elektromotoryczna: różnica potencjałów katody i anody, gdy ogniwo nie jest obciążone.' },
    ],
    formulas: [
      { expr: 'SEM = E_{katody} - E_{anody}', text: 'siła elektromotoryczna ogniwa' },
      { expr: 'm = \\frac{M · I · t}{z · F}', text: 'prawo elektrolizy Faradaya; z – liczba elektronów, F ≈ 96 500 C/mol' },
    ],
    examples: [
      {
        problem: 'Oblicz SEM standardowego ogniwa Daniella.',
        steps: ['Niższy potencjał ma cynk, więc jest anodą.', 'SEM = 0,34 − (−0,76) = 1,10 V.'],
        answer: '1,10 V',
      },
      {
        problem: 'Ile gramów miedzi wydzieli się na katodzie, gdy przez roztwór $CuSO4$ przepłynie ładunek 19 300 C?',
        steps: ['n(elektronów) = 19 300 : 96 500 = 0,2 mol.', 'Na 1 mol Cu potrzeba 2 mol elektronów, więc n(Cu) = 0,1 mol.', 'm = 0,1 · 64 = 6,4 g.'],
        answer: '6,4 g',
      },
    ],
    summary: [
      'W ogniwie reakcja daje prąd, w elektrolizerze prąd wymusza reakcję.',
      'Anoda to utlenianie, katoda to redukcja, bez wyjątków.',
      'SEM to potencjał katody minus potencjał anody.',
      'Metal o niższym potencjale chroni metal o wyższym przed korozją.',
    ],
  },

  'szybkosc-reakcji-chemicznych': {
    intro: 'Wybuch trwa ułamek sekundy, a rdzewienie samochodu lata. Kinetyka chemiczna wyjaśnia, od czego zależy tempo przemian i jak nim sterować.',
    sections: [
      {
        heading: 'Co to jest szybkość reakcji',
        blocks: [
          p('Szybkość reakcji określa, jak zmienia się stężenie substratu lub produktu w jednostce czasu. Zwykle podaje się ją w mol/(dm³ · s). Na początku jest największa, a potem maleje, bo substratów ubywa.'),
        ],
      },
      {
        heading: 'Teoria zderzeń i energia aktywacji',
        blocks: [
          p('Aby doszło do reakcji, cząsteczki muszą się zderzyć **z odpowiednią energią i w odpowiednim ustawieniu**. Minimalna energia potrzebna do skutecznego zderzenia to **energia aktywacji** $E_{a}$.'),
          p('Dlatego gaz ziemny nie zapala się sam w kontakcie z powietrzem. Potrzebuje iskry, która dostarczy energii na start.'),
        ],
      },
      {
        heading: 'Co wpływa na szybkość',
        blocks: [
          list(
            '**Stężenie** (lub ciśnienie gazów): więcej drobin w tej samej objętości to częstsze zderzenia.',
            '**Temperatura**: rośnie udział cząsteczek o energii większej od energii aktywacji.',
            '**Rozdrobnienie** ciała stałego: większa powierzchnia kontaktu. Sproszkowana kreda reaguje z kwasem szybciej niż kawałek.',
            '**Katalizator**: otwiera drogę reakcji o niższej energii aktywacji.',
            '**Rodzaj substratów**: sód reaguje z wodą gwałtownie, żelazo bardzo powoli.',
          ),
          note('Katalizator nie zmienia wszystkiego', 'Nie wpływa na efekt cieplny ani na ilość produktu w stanie równowagi. Pozwala jedynie szybciej ten stan osiągnąć.'),
        ],
      },
      {
        heading: 'Równanie kinetyczne',
        blocks: [
          p('Zależność szybkości od stężeń opisuje równanie kinetyczne. Wykładniki, czyli **rzędy reakcji**, wyznacza się doświadczalnie i nie zawsze są równe współczynnikom.'),
          eq(['2 NO + O2 -> 2 NO2'], ['v = k · [NO]^{2} · [O_{2}]', 'reakcja drugiego rzędu względem NO i pierwszego względem tlenu']),
          p('Stała szybkości k zależy od temperatury i katalizatora, ale nie od stężeń.'),
        ],
      },
    ],
    definitions: [
      { term: 'Energia aktywacji', text: 'Minimalna energia, jaką muszą mieć zderzające się drobiny, aby doszło do reakcji.' },
      { term: 'Katalizator', text: 'Substancja zwiększająca szybkość reakcji przez obniżenie energii aktywacji, odtwarzana po reakcji.' },
      { term: 'Inhibitor', text: 'Substancja spowalniająca reakcję.' },
    ],
    formulas: [
      { expr: 'v = \\frac{|Δc|}{Δt}', text: 'średnia szybkość reakcji' },
      { expr: '\\frac{v_{2}}{v_{1}} = γ^{ΔT/10}', text: 'reguła van’t Hoffa; γ – współczynnik temperaturowy, zwykle od 2 do 4' },
    ],
    examples: [
      {
        problem: 'Współczynnik temperaturowy reakcji wynosi 3. Ile razy wzrośnie szybkość po ogrzaniu układu z 20 °C do 50 °C?',
        steps: ['ΔT = 30 °C, czyli 30 : 10 = 3.', '$3^{3}$ = 27.'],
        answer: '27 razy',
      },
      {
        problem: 'Reakcję opisuje równanie $v = k · [NO]^{2} · [O_{2}]$. Jak zmieni się szybkość, gdy objętość naczynia zmniejszymy dwukrotnie?',
        steps: ['Stężenia obu gazów wzrosną dwukrotnie.', '$2^{2} · 2$ = 8.'],
        answer: 'Szybkość początkowa wzrośnie 8 razy.',
      },
    ],
    summary: [
      'Reakcja wymaga zderzenia z energią co najmniej równą energii aktywacji.',
      'Szybkość rośnie ze stężeniem, temperaturą i rozdrobnieniem substratów.',
      'Katalizator obniża energię aktywacji i nie zużywa się w reakcji.',
      'Rzędy reakcji wyznacza się doświadczalnie.',
    ],
  },

  'rownowaga-chemiczna': {
    intro: 'Nie każda reakcja biegnie do końca. W wielu produkty odtwarzają substraty, aż oba procesy się zrównają. Układ wygląda wtedy na nieruchomy, choć wciąż coś się w nim dzieje.',
    sections: [
      {
        heading: 'Równowaga dynamiczna',
        blocks: [
          p('W reakcji odwracalnej zachodzą jednocześnie dwa procesy: „w prawo” i „w lewo”. Gdy ich szybkości się zrównają, stężenia przestają się zmieniać. To **stan równowagi dynamicznej**.'),
          note('Równe szybkości, nie równe stężenia', 'W stanie równowagi stężenia są stałe, ale zwykle różne. Równe są szybkości reakcji w obu kierunkach.'),
        ],
      },
      {
        heading: 'Stała równowagi',
        blocks: [
          p('Dla reakcji $a A + b B <=> c C + d D$ stężeniowa stała równowagi to iloraz stężeń równowagowych produktów i substratów w potęgach równych współczynnikom.'),
          eq(['N2 + 3 H2 <=> 2 NH3'], ['K_{c} = \\frac{[NH_{3}]^{2}}{[N_{2}] · [H_{2}]^{3}}', 'stała równowagi syntezy amoniaku']),
          p('Duża wartość K oznacza przewagę produktów. Stała zależy **tylko od temperatury**. Stężeń czystych ciał stałych i czystych cieczy nie wpisujemy do wyrażenia.'),
        ],
      },
      {
        heading: 'Reguła przekory',
        blocks: [
          p('**Reguła Le Chateliera i Brauna**: układ w równowadze, na który zadziała bodziec, reaguje tak, by osłabić jego skutek.'),
          table(
            'Skutki zmian warunków',
            ['Zmiana', 'Równowaga przesuwa się'],
            ['dodanie substratu', 'w stronę produktów'],
            ['usunięcie produktu', 'w stronę produktów'],
            ['wzrost ciśnienia (zmniejszenie objętości)', 'w stronę mniejszej liczby moli gazów'],
            ['wzrost temperatury', 'w kierunku reakcji endotermicznej'],
            ['dodanie katalizatora', 'nie przesuwa się'],
          ),
        ],
      },
      {
        heading: 'Przykład z przemysłu: synteza amoniaku',
        blocks: [
          p('Synteza amoniaku jest egzotermiczna (ΔH < 0) i zachodzi ze zmniejszeniem liczby moli gazów z 4 do 2. Sprzyjają jej wysokie ciśnienie i niska temperatura. W niskiej temperaturze reakcja jest jednak zbyt wolna, dlatego stosuje się kompromis: około 400–500 °C, wysokie ciśnienie i katalizator żelazowy.'),
        ],
      },
    ],
    definitions: [
      { term: 'Reakcja odwracalna', text: 'Reakcja, która w danych warunkach może przebiegać w obu kierunkach.' },
      { term: 'Stan równowagi', text: 'Stan, w którym szybkości reakcji w obu kierunkach są równe, a stężenia reagentów stałe.' },
    ],
    formulas: [{ expr: 'K_{c} = \\frac{[C]^{c} · [D]^{d}}{[A]^{a} · [B]^{b}}', text: 'stężeniowa stała równowagi' }],
    examples: [
      {
        problem: 'W naczyniu o objętości 1 dm³ umieszczono po 1 molu $H2$ i $I2$. W stanie równowagi było 1,6 mol HI. Oblicz stałą równowagi.',
        steps: ['Równanie: $H2 + I2 <=> 2 HI$.', 'Na 1,6 mol HI zużyto po 0,8 mol substratów, więc zostało po 0,2 mol.', '$K_{c} = \\frac{1,6^{2}}{0,2 · 0,2} = \\frac{2,56}{0,04}$ = 64.'],
        answer: '64',
      },
      {
        problem: 'Jak wzrost ciśnienia wpłynie na równowagę $H2 + I2 <=> 2 HI$ (wszystkie reagenty są gazami)?',
        steps: ['Po lewej stronie są 2 mole gazów, po prawej też 2.', 'Zmiana objętości nie faworyzuje żadnej strony.'],
        answer: 'Położenie równowagi się nie zmieni.',
      },
    ],
    summary: [
      'Równowaga jest dynamiczna: obie reakcje biegną z równą szybkością.',
      'Stała równowagi zależy tylko od temperatury.',
      'Układ przeciwdziała narzuconej zmianie (reguła przekory).',
      'Katalizator przyspiesza osiągnięcie równowagi, ale jej nie przesuwa.',
    ],
  },

  weglowodory: {
    intro: 'Węgiel i wodór to tylko dwa pierwiastki, a tworzą ogromną liczbę związków: od gazu w kuchence po parafinę w świecy. Różnice wynikają z długości łańcucha i rodzaju wiązań.',
    sections: [
      {
        heading: 'Podział i wzory ogólne',
        blocks: [
          table(
            'Najważniejsze grupy węglowodorów',
            ['Grupa', 'Wiązania między atomami C', 'Wzór ogólny', 'Przykład'],
            ['alkany', 'tylko pojedyncze', '$C_{n}H_{2n+2}$', 'metan $CH4$'],
            ['alkeny', 'jedno podwójne', '$C_{n}H_{2n}$', 'eten $C2H4$'],
            ['alkiny', 'jedno potrójne', '$C_{n}H_{2n-2}$', 'etyn $C2H2$'],
            ['areny', 'układ aromatyczny', 'dla homologów benzenu $C_{n}H_{2n-6}$', 'benzen $C6H6$'],
          ),
          p('Kolejne związki w **szeregu homologicznym** różnią się o grupę $CH2$. Wraz z długością nierozgałęzionego łańcucha rośnie temperatura wrzenia.'),
        ],
      },
      {
        heading: 'Nazwy i izomery',
        blocks: [
          p('Rdzeń nazwy zależy od liczby atomów węgla: met-, et-, prop-, but-, pent-, heks-, hept-, okt-, non-, dek-. Końcówka wskazuje rodzaj wiązań: **-an**, **-en**, **-yn** lub **-in**.'),
          p('**Izomery** mają ten sam wzór sumaryczny, lecz inną budowę. Wzorowi $C4H10$ odpowiadają:'),
          list('butan: $CH3–CH2–CH2–CH3$', '2-metylopropan: $CH3–CH(CH3)–CH3$'),
        ],
      },
      {
        heading: 'Charakterystyczne reakcje',
        blocks: [
          eq(
            ['CH4 + 2 O2 -> CO2 + 2 H2O', 'spalanie całkowite'],
            ['2 CH4 + 3 O2 -> 2 CO + 4 H2O', 'spalanie niecałkowite przy niedoborze tlenu; powstaje trujący tlenek węgla(II), czyli czad'],
            ['CH4 + Cl2 ->[światło] CH3Cl + HCl', 'substytucja (podstawienie), typowa dla alkanów'],
            ['CH2=CH2 + Br2 -> CH2Br–CH2Br', 'addycja (przyłączenie), typowa dla alkenów i alkinów'],
            ['C6H6 + Br2 ->[FeBr3] C6H5Br + HBr', 'benzen ulega substytucji, a nie addycji'],
          ),
          note('Jak odróżnić alkan od alkenu?', 'Alkeny odbarwiają wodę bromową, bo przyłączają brom do wiązania podwójnego. Alkany w ciemności tego nie robią.'),
        ],
      },
      {
        heading: 'Reguła Markownikowa',
        blocks: [
          p('Gdy do niesymetrycznego alkenu przyłącza się cząsteczka typu HX, wodór trafia w przewadze do tego atomu węgla, który ma już **więcej atomów wodoru**.'),
          eq(['CH3–CH=CH2 + HCl -> CH3–CHCl–CH3', 'główny produkt: 2-chloropropan']),
        ],
      },
    ],
    definitions: [
      { term: 'Szereg homologiczny', text: 'Szereg związków o podobnej budowie i właściwościach, w którym kolejne człony różnią się o grupę CH₂.' },
      { term: 'Izomeria', text: 'Występowanie związków o tym samym wzorze sumarycznym, ale różnej budowie.' },
      { term: 'Addycja', text: 'Reakcja przyłączenia, w której z dwóch cząsteczek powstaje jedna, zwykle kosztem wiązania wielokrotnego.' },
    ],
    examples: [
      {
        problem: 'Podaj wzór sumaryczny alkanu o 8 atomach węgla.',
        steps: ['Wzór ogólny: $C_{n}H_{2n+2}$.', 'Dla n = 8 liczba atomów wodoru to 2 · 8 + 2 = 18.'],
        answer: '$C8H18$, oktan',
      },
      {
        problem: 'Węglowodór o masie molowej 42 g/mol odbarwia wodę bromową. Jaki to związek, jeśli ma jedno wiązanie wielokrotne?',
        steps: ['Dla alkenu M = 12n + 2n = 14n.', '14n = 42, więc n = 3.', 'Dla alkinu 14n − 2 = 42 nie daje liczby całkowitej.'],
        answer: 'Propen, $C3H6$',
      },
    ],
    summary: [
      'Alkany są nasycone, alkeny i alkiny nienasycone.',
      'Alkany ulegają substytucji, a alkeny i alkiny addycji.',
      'Woda bromowa pozwala wykryć wiązania wielokrotne.',
      'Izomery mają ten sam wzór sumaryczny, ale inną budowę.',
    ],
  },

  alkohole: {
    intro: 'Wystarczy zastąpić jeden atom wodoru grupą –OH, a gazowy etan zmienia się w ciecz mieszającą się z wodą. Ta niewielka grupa całkowicie zmienia charakter związku.',
    sections: [
      {
        heading: 'Budowa i nazwy',
        blocks: [
          p('**Alkohole** zawierają grupę hydroksylową –OH połączoną z nasyconym atomem węgla. Nazwę tworzy się przez dodanie końcówki **-ol**, np. etanol, propan-2-ol.'),
          p('**Rzędowość** alkoholu zależy od tego, z iloma atomami węgla łączy się atom węgla niosący grupę –OH:'),
          list('I-rzędowy: $CH3–CH2–OH$ (etanol)', 'II-rzędowy: $CH3–CH(OH)–CH3$ (propan-2-ol)', 'III-rzędowy: $(CH3)3C–OH$ (2-metylopropan-2-ol)'),
        ],
      },
      {
        heading: 'Właściwości fizyczne',
        blocks: [p('Grupy –OH tworzą **wiązania wodorowe**, dlatego alkohole mają znacznie wyższe temperatury wrzenia niż alkany o podobnej masie. Małe cząsteczki (metanol, etanol) mieszają się z wodą bez ograniczeń. Im dłuższy łańcuch węglowy, tym rozpuszczalność mniejsza.')],
      },
      {
        heading: 'Ważne reakcje',
        blocks: [
          eq(
            ['C6H12O6 ->[drożdże] 2 C2H5OH + 2 CO2↑', 'fermentacja alkoholowa'],
            ['2 C2H5OH + 2 Na -> 2 C2H5ONa + H2↑', 'z aktywnym metalem powstaje etanolan sodu'],
            ['CH3–CH2–OH + CuO ->[T] CH3–CHO + Cu + H2O', 'utlenianie alkoholu I-rzędowego do aldehydu'],
            ['C2H5OH ->[Al2O3, T] CH2=CH2 + H2O', 'eliminacja wody (dehydratacja)'],
          ),
          p('Alkohole II-rzędowe utleniają się do ketonów. III-rzędowe w tych warunkach się nie utleniają. Wodne roztwory alkoholi mają odczyn obojętny.'),
        ],
      },
      {
        heading: 'Glicerol i fenol',
        blocks: [
          p('**Glicerol** (propano-1,2,3-triol) ma trzy grupy –OH. Ze świeżo strąconym $Cu(OH)2$ tworzy roztwór o szafirowej barwie. Tak odróżnia się alkohole z grupami –OH przy sąsiednich atomach węgla od monohydroksylowych.'),
          p('**Fenol** $C6H5OH$ ma grupę –OH połączoną bezpośrednio z pierścieniem aromatycznym. Nie jest alkoholem: ma słabo kwasowy charakter i reaguje z zasadą sodową. Z roztworem $FeCl3$ daje fioletowe zabarwienie.'),
          eq('C6H5OH + NaOH -> C6H5ONa + H2O'),
          note('Metanol jest silną trucizną', 'Metanol wygląda i pachnie podobnie jak etanol, ale już niewielka ilość może spowodować ślepotę lub śmierć. Nie da się ich odróżnić po zapachu ani smaku.'),
        ],
      },
    ],
    definitions: [
      { term: 'Grupa funkcyjna', text: 'Atom lub grupa atomów, która nadaje związkowi charakterystyczne właściwości.' },
      { term: 'Alkohol polihydroksylowy', text: 'Alkohol, który ma więcej niż jedną grupę –OH, np. glikol etylenowy lub glicerol.' },
      { term: 'Fenole', text: 'Związki, w których grupa –OH łączy się bezpośrednio z pierścieniem aromatycznym.' },
    ],
    examples: [
      {
        problem: 'Ile gramów etanolu powstanie teoretycznie z 90 g glukozy?',
        steps: ['$C6H12O6 -> 2 C2H5OH + 2 CO2$', 'n(glukozy) = 90 : 180 = 0,5 mol.', 'n(etanolu) = 1 mol, a jego masa molowa to 46 g/mol.'],
        answer: '46 g',
      },
      {
        problem: 'Do dwóch probówek z etanolem i glicerolem dodano świeżo strącony $Cu(OH)2$. Czego należy się spodziewać?',
        steps: ['Etanol ma jedną grupę –OH, więc niebieski osad pozostaje.', 'Glicerol ma trzy grupy –OH przy sąsiednich atomach węgla i tworzy rozpuszczalny związek kompleksowy.'],
        answer: 'Szafirowy, klarowny roztwór pojawi się tylko w probówce z glicerolem.',
      },
    ],
    summary: [
      'Alkohole mają grupę –OH przy nasyconym atomie węgla i końcówkę -ol.',
      'Wiązania wodorowe podnoszą temperaturę wrzenia i ułatwiają mieszanie z wodą.',
      'I-rzędowe utleniają się do aldehydów, II-rzędowe do ketonów.',
      'Fenol, w przeciwieństwie do alkoholi, reaguje z NaOH.',
    ],
  },

  'aldehydy-i-ketony': {
    intro: 'Zapach migdałów, wanilii i zmywacza do paznokci zawdzięczamy tej samej grupie atomów, C=O. O tym, czy związek jest aldehydem, czy ketonem, decyduje jej położenie.',
    sections: [
      {
        heading: 'Grupa karbonylowa',
        blocks: [
          p('W **aldehydach** grupa C=O leży na końcu łańcucha i łączy się z atomem wodoru (–CHO). W **ketonach** znajduje się wewnątrz łańcucha, między dwoma atomami węgla.'),
          table(
            'Porównanie aldehydów i ketonów',
            ['Cecha', 'Aldehydy', 'Ketony'],
            ['Końcówka nazwy', '-al', '-on'],
            ['Najprostszy przykład', 'metanal $HCHO$', 'propanon $CH3–CO–CH3$'],
            ['Powstają z alkoholi', 'I-rzędowych', 'II-rzędowych'],
            ['Próba Tollensa i Trommera', 'dodatnia', 'na ogół ujemna'],
          ),
          p('Aldehyd i keton o tej samej liczbie atomów węgla są izomerami. Propanal i propanon mają wzór $C3H6O$.'),
        ],
      },
      {
        heading: 'Otrzymywanie',
        blocks: [
          eq(
            ['CH3–CH2–OH + CuO ->[T] CH3–CHO + Cu + H2O', 'etanol → etanal'],
            ['CH3–CH(OH)–CH3 + CuO ->[T] CH3–CO–CH3 + Cu + H2O', 'propan-2-ol → propanon'],
          ),
          p('Czarny tlenek miedzi(II) redukuje się przy tym do różowoczerwonej miedzi.'),
        ],
      },
      {
        heading: 'Próby redukcyjne',
        blocks: [
          p('Aldehydy łatwo utleniają się do kwasów karboksylowych, a więc są **reduktorami**. W zapisie uproszczonym:'),
          eq(
            ['CH3–CHO + Ag2O ->[NH3] CH3–COOH + 2 Ag↓', 'próba Tollensa: na szkle powstaje lustro srebrne'],
            ['CH3–CHO + 2 Cu(OH)2 ->[T] CH3–COOH + Cu2O↓ + 2 H2O', 'próba Trommera: powstaje ceglastoczerwony osad'],
          ),
          note('Uproszczenie w zapisie', 'Obie próby prowadzi się w środowisku zasadowym, więc w rzeczywistości powstaje sól kwasu karboksylowego, a w próbie Tollensa reaguje jon kompleksowy srebra.'),
        ],
      },
      {
        heading: 'Redukcja i zastosowania',
        blocks: [
          eq(['CH3–CHO + H2 ->[Ni] CH3–CH2–OH', 'redukcja aldehydu daje alkohol I-rzędowy']),
          list('**metanal**: składnik żywic i tworzyw, jego wodny roztwór to formalina; jest toksyczny i rakotwórczy,', '**etanal**: półprodukt w przemyśle, powstaje też w organizmie z etanolu,', '**propanon (aceton)**: popularny rozpuszczalnik.'),
        ],
      },
    ],
    definitions: [
      { term: 'Grupa karbonylowa', text: 'Grupa C=O obecna w aldehydach i ketonach.' },
      { term: 'Próba Tollensa', text: 'Reakcja z amoniakalnym roztworem tlenku srebra(I), w której związki o właściwościach redukujących wydzielają metaliczne srebro.' },
      { term: 'Próba Trommera', text: 'Reakcja z zasadową zawiesiną wodorotlenku miedzi(II) na gorąco, prowadząca do ceglastoczerwonego tlenku miedzi(I).' },
    ],
    examples: [
      {
        problem: 'Związek o wzorze $C3H6O$ nie daje lustra srebrnego i ma grupę karbonylową. Podaj jego nazwę.',
        steps: ['Możliwe związki karbonylowe: propanal i propanon.', 'Propanal jako aldehyd dałby dodatnią próbę Tollensa.'],
        answer: 'Propanon (aceton)',
      },
      {
        problem: 'Ile gramów srebra powstanie w próbie Tollensa z 0,1 mol etanalu?',
        steps: ['Z równania: 1 mol aldehydu daje 2 mol srebra.', 'n(Ag) = 0,2 mol, m = 0,2 · 108 = 21,6 g.'],
        answer: '21,6 g',
      },
    ],
    summary: [
      'Aldehyd ma grupę –CHO na końcu łańcucha, keton grupę C=O wewnątrz.',
      'Utlenianie alkoholi I-rzędowych daje aldehydy, a II-rzędowych ketony.',
      'Aldehydy dają dodatni wynik prób Tollensa i Trommera.',
      'Redukcja prowadzi z powrotem do alkoholi.',
    ],
  },

  'kwasy-karboksylowe': {
    intro: 'Ocet, sok z cytryny i mydło wydają się nie mieć nic wspólnego. Łączy je grupa karboksylowa –COOH.',
    sections: [
      {
        heading: 'Budowa i nazwy',
        blocks: [
          p('Kwasy karboksylowe zawierają grupę **–COOH**. Nazwa systematyczna powstaje od nazwy węglowodoru: kwas metanowy, etanowy, propanowy…'),
          table(
            'Wybrane kwasy karboksylowe',
            ['Wzór', 'Nazwa systematyczna', 'Nazwa zwyczajowa'],
            ['$HCOOH$', 'metanowy', 'mrówkowy'],
            ['$CH3COOH$', 'etanowy', 'octowy'],
            ['$C15H31COOH$', 'heksadekanowy', 'palmitynowy'],
            ['$C17H35COOH$', 'oktadekanowy', 'stearynowy'],
            ['$C17H33COOH$', '(Z)-oktadec-9-enowy', 'oleinowy (nienasycony)'],
          ),
        ],
      },
      {
        heading: 'Właściwości kwasowe',
        blocks: [
          p('W wodzie dysocjują częściowo, są więc słabymi elektrolitami. Są jednak mocniejsze od kwasu węglowego, dlatego wypierają go z soli.'),
          eq(
            ['CH3COOH + NaOH -> CH3COONa + H2O', 'z zasadą powstaje octan (etanian) sodu'],
            ['2 CH3COOH + Mg -> (CH3COO)2Mg + H2↑', 'z aktywnym metalem'],
            ['CH3COOH + NaHCO3 -> CH3COONa + H2O + CO2↑', 'ocet z sodą oczyszczoną: pieni się od dwutlenku węgla'],
          ),
        ],
      },
      {
        heading: 'Kwasy tłuszczowe i mydła',
        blocks: [
          p('**Wyższe kwasy karboksylowe** mają długie łańcuchy węglowe. Nasycone (palmitynowy, stearynowy) są stałe, a nienasycony oleinowy jest cieczą i odbarwia wodę bromową.'),
          p('Ich sole sodowe i potasowe to **mydła**:'),
          eq('C17H35COOH + NaOH -> C17H35COONa + H2O'),
          p('Anion mydła ma część hydrofilową (–COO⁻), którą przyciąga woda, i hydrofobowy łańcuch, który wnika w tłuszcz. Dzięki temu brud daje się oderwać i spłukać.'),
          note('Mydło a twarda woda', 'Jony wapnia i magnezu tworzą z anionami mydła trudno rozpuszczalny osad. Dlatego w twardej wodzie mydło słabo się pieni.'),
        ],
      },
      {
        heading: 'Kwas mrówkowy jest wyjątkowy',
        blocks: [p('W cząsteczce $HCOOH$ można wyróżnić nie tylko grupę karboksylową, ale i fragment aldehydowy. Dlatego kwas metanowy ma właściwości redukujące, np. daje dodatni wynik próby Tollensa.')],
      },
    ],
    definitions: [
      { term: 'Grupa karboksylowa', text: 'Grupa –COOH, charakterystyczna dla kwasów karboksylowych.' },
      { term: 'Mydła', text: 'Sole (głównie sodowe i potasowe) wyższych kwasów karboksylowych.' },
      { term: 'Reakcja estryfikacji', text: 'Reakcja kwasu z alkoholem, w której powstają ester i woda.' },
    ],
    examples: [
      {
        problem: 'Jak odróżnić kwas stearynowy od oleinowego?',
        steps: ['Różnią się obecnością wiązania podwójnego w łańcuchu.', 'Wiązanie podwójne przyłącza brom.'],
        answer: 'Kwas oleinowy odbarwi wodę bromową, stearynowy nie. Dodatkowo w temperaturze pokojowej oleinowy jest cieczą, a stearynowy ciałem stałym.',
      },
      {
        problem: 'Ile gramów kwasu octowego znajduje się w 200 g octu 10-procentowego i ile moli NaOH go zobojętni?',
        steps: ['m = 10% · 200 g = 20 g.', 'M = 60 g/mol, więc n = 20 : 60 ≈ 0,33 mol.', 'Kwas reaguje z NaOH w stosunku 1 : 1.'],
        answer: '20 g kwasu, do zobojętnienia potrzeba ok. 0,33 mol NaOH.',
      },
    ],
    summary: [
      'Kwasy karboksylowe mają grupę –COOH i są słabymi kwasami.',
      'Reagują z aktywnymi metalami, tlenkami metali, zasadami i węglanami.',
      'Mydła to sole sodowe i potasowe kwasów tłuszczowych.',
      'Kwas oleinowy jest nienasycony i odbarwia wodę bromową.',
    ],
  },
}

export default content
