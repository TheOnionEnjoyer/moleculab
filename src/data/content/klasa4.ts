import type { ContentMap } from '.'
import { eq, list, note, p, steps, table } from './blocks'

const content: ContentMap = {
  estry: {
    intro: 'Aromat banana, ananasa czy jabłka to w dużej mierze zasługa estrów. Powstają z kwasu i alkoholu, a do substratów można wrócić, rozkładając je wodą.',
    sections: [
      {
        heading: 'Budowa i nazwy',
        blocks: [
          p('Ester zawiera wiązanie **–COO–**. Fragment po stronie grupy C=O pochodzi od kwasu, a ten połączony z tlenem od alkoholu.'),
          p('Nazwa składa się z dwóch części: najpierw kwas (końcówka **-an**), potem grupa z alkoholu (**-ylu**).'),
          table(
            'Przykłady estrów',
            ['Wzór', 'Nazwa', 'Kwas', 'Alkohol'],
            ['$HCOOCH3$', 'metanian metylu', 'metanowy', 'metanol'],
            ['$CH3COOC2H5$', 'etanian etylu (octan etylu)', 'etanowy', 'etanol'],
            ['$C3H7COOC2H5$', 'butanian etylu', 'butanowy', 'etanol'],
          ),
        ],
      },
      {
        heading: 'Estryfikacja',
        blocks: [
          eq(['CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O', 'katalizator: stężony kwas siarkowy(VI)']),
          p('Reakcja jest **odwracalna**. Kwas siarkowy(VI) pełni podwójną rolę: przyspiesza reakcję i wiąże wodę, dzięki czemu równowaga przesuwa się w stronę estru.'),
          note('Skąd pochodzi tlen w wodzie?', 'Badania z użyciem izotopu tlenu-18 wykazały, że w typowej estryfikacji alkoholi I-rzędowych grupa –OH odrywa się od kwasu, a atom wodoru od alkoholu.'),
        ],
      },
      {
        heading: 'Hydroliza',
        blocks: [
          eq(
            ['CH3COOC2H5 + H2O <=> CH3COOH + C2H5OH', 'kwasowa: odwracalna, daje kwas i alkohol'],
            ['CH3COOC2H5 + NaOH -> CH3COONa + C2H5OH', 'zasadowa (zmydlanie): praktycznie nieodwracalna, daje sól i alkohol'],
          ),
        ],
      },
      {
        heading: 'Właściwości i zastosowanie',
        blocks: [p('Estry o małych cząsteczkach to lotne ciecze o przyjemnym zapachu, słabo rozpuszczalne w wodzie. Ich cząsteczki nie tworzą między sobą wiązań wodorowych, dlatego wrą w niższej temperaturze niż kwasy o tej samej liczbie atomów węgla.'), list('rozpuszczalniki farb i lakierów,', 'aromaty spożywcze i kosmetyczne,', 'woski i tłuszcze, czyli estry występujące w przyrodzie.')],
      },
    ],
    definitions: [
      { term: 'Ester', text: 'Związek powstający w reakcji kwasu z alkoholem, zawierający w przypadku kwasów karboksylowych grupę –COO–.' },
      { term: 'Reakcja kondensacji', text: 'Połączenie cząsteczek z wydzieleniem małej cząsteczki, np. wody.' },
    ],
    examples: [
      {
        problem: 'Z jakiego kwasu i alkoholu powstał propanian metylu? Podaj wzór estru.',
        steps: ['Propanian: kwas propanowy $C2H5COOH$.', 'Metylu: metanol $CH3OH$.', 'Usuwamy cząsteczkę wody i łączymy fragmenty.'],
        answer: '$C2H5COOCH3$',
      },
      {
        problem: 'Zmieszano 1 mol kwasu etanowego i 1 mol etanolu. W stanie równowagi powstało ⅔ mola estru. Oblicz stałą równowagi.',
        steps: ['W równowadze: po ⅔ mola estru i wody oraz po ⅓ mola kwasu i alkoholu.', 'Objętość się skraca, bo po obu stronach są po dwa mole.', '$K = \\frac{2/3 · 2/3}{1/3 · 1/3} = 4$.'],
        answer: 'K = 4',
      },
    ],
    summary: [
      'Kwas + alkohol ⇌ ester + woda.',
      'Hydroliza kwasowa daje kwas, a zasadowa jego sól.',
      'W nazwie pierwszy człon pochodzi od kwasu, drugi od alkoholu.',
      'Usuwanie wody przesuwa równowagę w stronę estru.',
    ],
  },

  'aminy-i-amidy': {
    intro: 'Zapach ryb i mocznik w nawozach mają wspólny mianownik: azot. Aminy i amidy wyglądają podobnie, ale zachowują się zupełnie inaczej.',
    sections: [
      {
        heading: 'Aminy: pochodne amoniaku',
        blocks: [
          p('**Aminy** powstają przez zastąpienie atomów wodoru w amoniaku grupami węglowodorowymi. Rzędowość zależy od **liczby zastąpionych atomów wodoru**, inaczej niż w alkoholach.'),
          list('I-rzędowa: $CH3NH2$ (metyloamina)', 'II-rzędowa: $(CH3)2NH$ (dimetyloamina)', 'III-rzędowa: $(CH3)3N$ (trimetyloamina, odpowiada za zapach ryb)', 'aromatyczna: $C6H5NH2$ (fenyloamina, anilina)'),
        ],
      },
      {
        heading: 'Zasadowość amin',
        blocks: [
          p('Atom azotu ma wolną parę elektronową, którą może przyłączyć proton. Dlatego aminy są **zasadami Brønsteda**.'),
          eq(['CH3NH2 + H2O <=> CH3NH3^{+} + OH^{-}', 'odczyn zasadowy'], ['CH3NH2 + HCl -> CH3NH3Cl', 'z kwasem powstaje sól: chlorek metyloamoniowy']),
          p('Metyloamina jest silniejszą zasadą niż amoniak, a anilina znacznie słabszą, bo wolna para azotu oddziałuje z pierścieniem aromatycznym.'),
        ],
      },
      {
        heading: 'Amidy',
        blocks: [
          p('**Amidy** zawierają grupę **–CO–NH₂** (lub jej podstawione odmiany). Powstają z kwasów karboksylowych i amoniaku lub amin.'),
          eq(['CH3COOH + NH3 ->[T] CH3CONH2 + H2O', 'zapis sumaryczny: przejściowo tworzy się octan amonu']),
          p('Wolna para elektronowa azotu jest przyciągana przez sąsiednią grupę C=O i trudniej przyłącza proton. Wodne roztwory amidów mają więc odczyn **praktycznie obojętny**.'),
        ],
      },
      {
        heading: 'Mocznik',
        blocks: [
          p('**Mocznik** $CO(NH2)2$ jest diamidem kwasu węglowego. W organizmie powstaje jako produkt przemiany białek, a w przemyśle wytwarza się go głównie jako nawóz azotowy.'),
          eq(['CO(NH2)2 + H2O ->[T] CO2↑ + 2 NH3↑', 'hydroliza mocznika']),
        ],
      },
    ],
    definitions: [
      { term: 'Grupa aminowa', text: 'Grupa –NH₂ charakterystyczna dla amin I-rzędowych i aminokwasów.' },
      { term: 'Wiązanie amidowe', text: 'Wiązanie –CO–NH–. W białkach nazywa się je peptydowym.' },
    ],
    examples: [
      {
        problem: 'Określ rzędowość amin: $C2H5NH2$, $C2H5NHCH3$.',
        steps: ['Liczymy atomy wodoru zastąpione w $NH3$.', 'W pierwszej zastąpiono jeden, w drugiej dwa.'],
        answer: 'Etyloamina jest I-rzędowa, a N-metyloetyloamina II-rzędowa.',
      },
      {
        problem: 'W dwóch probówkach znajdują się wodne roztwory metyloaminy i acetamidu. Jak je odróżnić?',
        steps: ['Metyloamina jest zasadą, acetamid ma odczyn praktycznie obojętny.', 'Dodajemy fenoloftaleinę.'],
        answer: 'Malinowe zabarwienie pojawi się tylko w roztworze metyloaminy.',
      },
    ],
    summary: [
      'Aminy są pochodnymi amoniaku i mają odczyn zasadowy.',
      'Rzędowość aminy to liczba atomów wodoru zastąpionych w amoniaku.',
      'Amidy zawierają grupę –CO–N i są praktycznie obojętne.',
      'Mocznik to diamid kwasu węglowego.',
    ],
  },

  'aminokwasy-i-bialka': {
    intro: 'Z około dwudziestu aminokwasów powstają tysiące białek: enzymy, mięśnie, przeciwciała, jedwab. O ich działaniu decydują kolejność i ułożenie w przestrzeni.',
    sections: [
      {
        heading: 'Aminokwasy: dwie grupy w jednej cząsteczce',
        blocks: [
          p('**Aminokwasy** mają zasadową grupę aminową $–NH2$ i kwasową grupę karboksylową –COOH. Aminokwasy białkowe to α-aminokwasy: obie grupy łączą się z tym samym atomem węgla.'),
          list('glicyna: $NH2–CH2–COOH$', 'alanina: $NH2–CH(CH3)–COOH$'),
          p('Grupy te oddziałują ze sobą i powstaje **jon obojnaczy** $^{+}NH3–CH2–COO^{-}$. Dlatego aminokwasy są krystalicznymi ciałami stałymi, dobrze rozpuszczalnymi w wodzie.'),
        ],
      },
      {
        heading: 'Charakter amfoteryczny',
        blocks: [
          eq(['NH2–CH2–COOH + NaOH -> NH2–CH2–COONa + H2O', 'reaguje jak kwas'], ['NH2–CH2–COOH + HCl -> Cl^{-} + ^{+}NH3–CH2–COOH', 'reaguje jak zasada']),
          p('**Punkt izoelektryczny (pI)** to pH, przy którym aminokwas występuje głównie jako jon obojnaczy i nie wędruje w polu elektrycznym.'),
        ],
      },
      {
        heading: 'Wiązanie peptydowe i struktury białek',
        blocks: [
          eq(['2 NH2–CH2–COOH -> NH2–CH2–CO–NH–CH2–COOH + H2O', 'z dwóch cząsteczek glicyny powstaje dipeptyd']),
          list(
            '**I-rzędowa**: kolejność aminokwasów w łańcuchu,',
            '**II-rzędowa**: α-helisa lub β-kartka, utrzymywana wiązaniami wodorowymi,',
            '**III-rzędowa**: przestrzenne ułożenie całego łańcucha,',
            '**IV-rzędowa**: połączenie kilku łańcuchów, np. w hemoglobinie.',
          ),
        ],
      },
      {
        heading: 'Denaturacja i wykrywanie białek',
        blocks: [
          p('**Denaturacja** niszczy strukturę przestrzenną białka, ale nie zrywa wiązań peptydowych. Wywołują ją wysoka temperatura, mocne kwasy i zasady, sole metali ciężkich i stężony etanol. **Wysalanie**, np. roztworem $NaCl$ lub $(NH4)2SO4$, jest zwykle odwracalne.'),
          table(
            'Reakcje charakterystyczne białek',
            ['Reakcja', 'Odczynnik', 'Obserwacja', 'Co wykrywa'],
            ['biuretowa', '$Cu(OH)2$ w środowisku zasadowym', 'fioletowe zabarwienie', 'wiązania peptydowe (co najmniej dwa)'],
            ['ksantoproteinowa', 'stężony $HNO3$', 'żółte zabarwienie', 'pierścienie aromatyczne w aminokwasach'],
          ),
          note('Przykład z kuchni', 'Ścięte białko jaja to przykład denaturacji nieodwracalnej. Jajka nie da się „odgotować”.'),
        ],
      },
    ],
    definitions: [
      { term: 'Jon obojnaczy', text: 'Drobina zawierająca jednocześnie ładunek dodatni i ujemny, na zewnątrz obojętna.' },
      { term: 'Wiązanie peptydowe', text: 'Wiązanie –CO–NH– powstające między grupą karboksylową jednego aminokwasu a aminową drugiego.' },
      { term: 'Denaturacja', text: 'Zniszczenie struktury przestrzennej białka prowadzące do utraty jego funkcji.' },
    ],
    examples: [
      {
        problem: 'Ile różnych dipeptydów można otrzymać z mieszaniny glicyny i alaniny?',
        steps: ['Kolejność ma znaczenie, bo końce łańcucha są różne.', 'Możliwości: Gly-Gly, Ala-Ala, Gly-Ala, Ala-Gly.'],
        answer: '4 (bez uwzględniania izomerii optycznej)',
      },
      {
        problem: 'Oblicz masę molową tripeptydu zbudowanego wyłącznie z glicyny (M = 75 g/mol).',
        steps: ['Powstają dwa wiązania peptydowe, więc odłączają się 2 cząsteczki wody.', '3 · 75 − 2 · 18 = 225 − 36 = 189.'],
        answer: '189 g/mol',
      },
    ],
    summary: [
      'Aminokwasy są amfoteryczne i tworzą jony obojnacze.',
      'Wiązanie peptydowe powstaje z wydzieleniem cząsteczki wody.',
      'Denaturacja niszczy strukturę przestrzenną, lecz nie I-rzędową.',
      'Reakcje biuretowa i ksantoproteinowa służą do wykrywania białek.',
    ],
  },

  cukry: {
    intro: 'Cukry to nie tylko słodycz. Skrobia w ziemniaku i celuloza w papierze także do nich należą, choć wcale nie są słodkie.',
    sections: [
      {
        heading: 'Podział',
        blocks: [
          table(
            'Rodzaje cukrów',
            ['Grupa', 'Przykłady', 'Wzór', 'Hydroliza'],
            ['monosacharydy', 'glukoza, fruktoza', '$C6H12O6$', 'nie ulegają'],
            ['disacharydy', 'sacharoza, maltoza, laktoza', '$C12H22O11$', 'na 2 cukry proste'],
            ['polisacharydy', 'skrobia, celuloza, glikogen', '$(C6H10O5)_{n}$', 'na wiele cząsteczek glukozy'],
          ),
        ],
      },
      {
        heading: 'Glukoza i fruktoza',
        blocks: [
          p('Glukoza i fruktoza są izomerami. Glukoza to **aldoheksoza** (ma grupę aldehydową), a fruktoza **ketoheksoza** (ma grupę ketonową). W roztworze występują głównie w formie pierścieniowej.'),
          p('Obie dają dodatni wynik prób Tollensa i Trommera. Fruktoza dlatego, że w środowisku zasadowym przekształca się częściowo w glukozę.'),
          eq(['6 CO2 + 6 H2O ->[światło, chlorofil] C6H12O6 + 6 O2', 'fotosynteza'], ['C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O', 'oddychanie tlenowe (zapis sumaryczny)']),
        ],
      },
      {
        heading: 'Disacharydy',
        blocks: [
          eq(['C12H22O11 + H2O ->[H^{+}] C6H12O6 + C6H12O6', 'hydroliza sacharozy: powstają glukoza i fruktoza']),
          p('**Sacharoza nie jest cukrem redukującym**, ponieważ jej reszty cukrowe łączą się przez atomy węgla odpowiedzialne za właściwości redukujące. Maltoza i laktoza są redukujące.'),
        ],
      },
      {
        heading: 'Skrobia i celuloza',
        blocks: [
          p('Obie są zbudowane z reszt glukozy, ale różnią się sposobem ich połączenia: w skrobi występują wiązania α-glikozydowe, w celulozie β-glikozydowe. Enzymy człowieka rozkładają tylko te pierwsze, dlatego celuloza jest dla nas błonnikiem.'),
          eq(['(C6H10O5)_{n} + n H2O ->[H^{+}, T] n C6H12O6', 'hydroliza skrobi lub celulozy']),
          note('Wykrywanie skrobi', 'Roztwór jodu w jodku potasu (płyn Lugola) barwi skrobię na granatowo. Barwa znika po ogrzaniu i wraca po ostudzeniu.'),
        ],
      },
    ],
    definitions: [
      { term: 'Cukier redukujący', text: 'Cukier dający dodatni wynik prób Tollensa i Trommera.' },
      { term: 'Wiązanie glikozydowe', text: 'Wiązanie łączące reszty cukrowe przez atom tlenu.' },
    ],
    examples: [
      {
        problem: 'Jak sprawdzić, że sacharoza uległa hydrolizie?',
        steps: ['Sama sacharoza nie daje próby Trommera.', 'Ogrzewamy ją z rozcieńczonym kwasem, a po ostudzeniu zobojętniamy roztwór.', 'Wykonujemy próbę Trommera.'],
        answer: 'Ceglastoczerwony osad świadczy o obecności cukrów prostych, a więc o zajściu hydrolizy.',
      },
      {
        problem: 'Ile dm³ tlenu (warunki normalne) powstaje w fotosyntezie, w której tworzy się 18 g glukozy?',
        steps: ['n(glukozy) = 18 : 180 = 0,1 mol.', 'Na 1 mol glukozy przypada 6 mol tlenu, więc $n(O_{2})$ = 0,6 mol.', 'V = 0,6 · 22,4 = 13,44 dm³.'],
        answer: '13,44 dm³',
      },
    ],
    summary: [
      'Cukry dzielimy na proste, dwucukry i wielocukry.',
      'Glukoza i fruktoza to izomery o wzorze $C6H12O6$.',
      'Sacharoza nie daje prób Tollensa i Trommera, a glukoza tak.',
      'Skrobię wykrywa się jodem: pojawia się granatowa barwa.',
    ],
  },

  tluszcze: {
    intro: 'Masło jest stałe, a oliwa płynna, choć jedno i drugie to tłuszcz. O różnicy decydują wiązania podwójne ukryte w długich łańcuchach.',
    sections: [
      {
        heading: 'Budowa',
        blocks: [
          p('Tłuszcze właściwe to **estry glicerolu i wyższych kwasów karboksylowych** (triglicerydy). Jedna cząsteczka glicerolu łączy się z trzema resztami kwasowymi, jednakowymi lub różnymi.'),
          eq(['C3H5(OH)3 + 3 C17H35COOH <=> C3H5(OOCC17H35)3 + 3 H2O', 'powstaje tristearynian glicerolu']),
        ],
      },
      {
        heading: 'Tłuszcze stałe i ciekłe',
        blocks: [
          table(
            'Porównanie tłuszczów',
            ['Cecha', 'Stałe', 'Ciekłe (oleje)'],
            ['Przeważające reszty kwasowe', 'nasycone', 'nienasycone'],
            ['Pochodzenie', 'głównie zwierzęce', 'głównie roślinne'],
            ['Woda bromowa', 'nie odbarwiają lub słabo', 'odbarwiają'],
            ['Przykłady', 'smalec, masło', 'oliwa, olej rzepakowy'],
          ),
          p('Wyjątkami są np. tran (ciekły, zwierzęcy) i olej kokosowy (stały w chłodnym pomieszczeniu, roślinny).'),
        ],
      },
      {
        heading: 'Zmydlanie',
        blocks: [
          p('Hydroliza tłuszczu w środowisku zasadowym daje glicerol i **mydło**.'),
          eq('C3H5(OOCC17H35)3 + 3 NaOH ->[T] C3H5(OH)3 + 3 C17H35COONa'),
          p('W środowisku kwasowym lub pod wpływem enzymów (lipaz) powstają glicerol i wolne kwasy tłuszczowe.'),
        ],
      },
      {
        heading: 'Utwardzanie i jełczenie',
        blocks: [
          p('**Utwardzanie** to przyłączanie wodoru do wiązań podwójnych. Z ciekłego oleju powstaje tłuszcz stały.'),
          eq('C3H5(OOCC17H33)3 + 3 H2 ->[Ni, T] C3H5(OOCC17H35)3'),
          p('**Jełczenie** jest skutkiem utleniania i hydrolizy tłuszczów. Przyspieszają je światło, ciepło i dostęp powietrza.'),
          note('Izomery trans', 'Podczas częściowego utwardzania mogą powstawać kwasy tłuszczowe o konfiguracji trans, które niekorzystnie wpływają na układ krążenia. Dlatego ich zawartość w żywności jest ograniczana.'),
        ],
      },
    ],
    definitions: [
      { term: 'Tłuszcze', text: 'Estry glicerolu i wyższych kwasów karboksylowych.' },
      { term: 'Zmydlanie', text: 'Zasadowa hydroliza estru; w przypadku tłuszczów prowadzi do glicerolu i mydła.' },
    ],
    examples: [
      {
        problem: 'Ile gramów NaOH potrzeba do zmydlenia 89 g tristearynianu glicerolu (M = 890 g/mol)?',
        steps: ['n(tłuszczu) = 89 : 890 = 0,1 mol.', 'Na 1 mol tłuszczu przypadają 3 mole NaOH, czyli potrzeba 0,3 mol.', 'm = 0,3 · 40 = 12 g.'],
        answer: '12 g',
      },
      {
        problem: 'Jak odróżnić olej roślinny od oleju parafinowego (mieszaniny alkanów)?',
        steps: ['Oba są niepolarne i nie mieszają się z wodą.', 'Olej roślinny jest estrem i zawiera wiązania podwójne, parafinowy nie.'],
        answer: 'Olej roślinny odbarwi wodę bromową, a ogrzewany z NaOH ulegnie zmydleniu. Parafinowy nie zareaguje.',
      },
    ],
    summary: [
      'Tłuszcze to estry glicerolu i kwasów tłuszczowych.',
      'Im więcej wiązań podwójnych, tym niższa temperatura topnienia.',
      'Zmydlanie daje glicerol i mydło.',
      'Utwardzanie to uwodornienie wiązań podwójnych.',
    ],
  },

  polimery: {
    intro: 'Butelka, sweter, opona i DNA mają podobną zasadę budowy: to długie łańcuchy powtarzających się elementów.',
    sections: [
      {
        heading: 'Od monomeru do polimeru',
        blocks: [
          p('**Monomer** to mała cząsteczka zdolna do łączenia się z innymi. **Mer** to powtarzający się fragment łańcucha. Liczba merów n to **stopień polimeryzacji**.'),
          p('Polimery dzielimy na naturalne (celuloza, białka, kauczuk naturalny) i syntetyczne (polietylen, nylon).'),
        ],
      },
      {
        heading: 'Polimeryzacja i polikondensacja',
        blocks: [
          p('W **polimeryzacji addycyjnej** monomery z wiązaniem podwójnym łączą się bez produktów ubocznych.'),
          eq(['n CH2=CH2 -> [–CH2–CH2–]_{n}', 'eten → polietylen (PE)'], ['n CH2=CHCl -> [–CH2–CHCl–]_{n}', 'chloroeten → poli(chlorek winylu) (PVC)']),
          p('W **polikondensacji** oprócz polimeru powstaje mała cząsteczka, zwykle woda. Tak otrzymuje się poliestry (np. PET) i poliamidy (np. nylon).'),
        ],
      },
      {
        heading: 'Popularne tworzywa',
        blocks: [
          table(
            'Tworzywa i ich zastosowanie',
            ['Skrót', 'Nazwa', 'Kod recyklingu', 'Zastosowanie'],
            ['PET', 'poli(tereftalan etylenu)', '1', 'butelki, włókna poliestrowe'],
            ['PE', 'polietylen', '2 (HDPE), 4 (LDPE)', 'folie, pojemniki'],
            ['PVC', 'poli(chlorek winylu)', '3', 'rury, ramy okienne, wykładziny'],
            ['PP', 'polipropylen', '5', 'pojemniki na żywność, nakrętki'],
            ['PS', 'polistyren', '6', 'styropian, obudowy'],
          ),
        ],
      },
      {
        heading: 'Właściwości a środowisko',
        blocks: [
          p('**Termoplasty** (PE, PET, PVC) miękną po ogrzaniu i można je wielokrotnie formować. **Duroplasty** po utwardzeniu już nie miękną, bo ich łańcuchy są trwale usieciowane.'),
          p('Większość tworzyw syntetycznych rozkłada się bardzo wolno. Dlatego ważne są ograniczanie zużycia, ponowne wykorzystanie i segregacja. Tworzyw nie wolno spalać w domu: powstają toksyczne produkty, a z PVC także chlorowodór.'),
        ],
      },
    ],
    definitions: [
      { term: 'Polimer', text: 'Związek o dużej masie cząsteczkowej, zbudowany z wielu powtarzających się merów.' },
      { term: 'Mer', text: 'Najmniejszy powtarzający się fragment łańcucha polimeru.' },
      { term: 'Wulkanizacja', text: 'Sieciowanie kauczuku siarką, w którym powstaje sprężysta guma.' },
    ],
    formulas: [{ expr: 'n = \\frac{M_{polimeru}}{M_{meru}}', text: 'stopień polimeryzacji' }],
    examples: [
      {
        problem: 'Średnia masa molowa polietylenu wynosi 28 000 g/mol. Oblicz stopień polimeryzacji.',
        steps: ['Mer: $–CH2–CH2–$, M = 28 g/mol.', 'n = 28 000 : 28 = 1000.'],
        answer: 'n = 1000',
      },
      {
        problem: 'Z jakiego monomeru powstaje polimer $[–CH2–CH(CH3)–]_{n}$?',
        steps: ['W merze odtwarzamy wiązanie podwójne między atomami węgla łańcucha głównego.'],
        answer: 'Z propenu $CH2=CH–CH3$. Polimer to polipropylen.',
      },
    ],
    summary: [
      'Polimer składa się z powtarzających się merów.',
      'Polimeryzacja addycyjna nie daje produktów ubocznych, polikondensacja tak.',
      'Termoplasty można przetapiać, duroplastów nie.',
      'Kody recyklingu od 1 do 7 ułatwiają segregację tworzyw.',
    ],
  },

  'powtorzenie-najwazniejszych-zagadnien': {
    intro: 'Ten przegląd zbiera wzory, reguły i pułapki, które przewijają się przez cały kurs. Potraktuj go jak mapę: gdy coś brzmi obco, wróć do odpowiedniego tematu.',
    sections: [
      {
        heading: 'Budowa materii',
        blocks: [
          list(
            'Z to liczba protonów, A to protony i neutrony razem, a ładunek zależy od liczby elektronów.',
            'W okresie w prawo elektroujemność rośnie, a promień atomu maleje. W grupie w dół jest odwrotnie.',
            'Wiązanie jonowe: metal z niemetalem. Kowalencyjne: niemetale między sobą. Zawsze sprawdź różnicę elektroujemności.',
            'O polarności cząsteczki decyduje też jej kształt ($CO2$ jest niepolarny, $H2O$ polarna).',
          ),
        ],
      },
      {
        heading: 'Obliczenia',
        blocks: [
          p('W większości zadań droga prowadzi przez mole. Pilnuj jednostek i zapisuj je przy każdej liczbie.'),
          note('Typowe pułapki', 'Objętość 22,4 dm³/mol dotyczy tylko gazów w warunkach normalnych. Masa roztworu to nie masa wody. Stężenie molowe odnosi się do objętości roztworu w dm³, a nie w cm³.'),
        ],
      },
      {
        heading: 'Reakcje nieorganiczne',
        blocks: [
          table(
            'Co z czym reaguje',
            ['Substancja', 'Reaguje z', 'Przykład'],
            ['tlenek zasadowy', 'kwasami i tlenkami kwasowymi', '$CaO + 2 HCl -> CaCl2 + H2O$'],
            ['tlenek kwasowy', 'zasadami i tlenkami zasadowymi', '$CO2 + 2 NaOH -> Na2CO3 + H2O$'],
            ['wodorotlenek amfoteryczny', 'kwasami i mocnymi zasadami', '$Zn(OH)2 + 2 NaOH -> Na2[Zn(OH)4]$'],
            ['sól', 'mocniejszym kwasem, zasadą lub inną solą (gdy powstaje osad albo gaz)', '$Na2CO3 + CaCl2 -> CaCO3↓ + 2 NaCl$'],
          ),
          list('Utlenianie to oddawanie elektronów, a redukcja ich przyjmowanie.', 'Anoda: zawsze utlenianie. Katoda: zawsze redukcja.', 'Stałą równowagi zmienia tylko temperatura.'),
        ],
      },
      {
        heading: 'Próby w chemii organicznej',
        blocks: [
          table(
            'Najważniejsze próby identyfikacyjne',
            ['Wykrywamy', 'Odczynnik', 'Obserwacja'],
            ['wiązanie wielokrotne C–C', 'woda bromowa', 'odbarwienie'],
            ['alkohol polihydroksylowy', '$Cu(OH)2$ na zimno', 'szafirowy roztwór'],
            ['grupę aldehydową', '$Cu(OH)2$ na gorąco', 'ceglastoczerwony osad'],
            ['fenole', 'roztwór $FeCl3$', 'zwykle fioletowe zabarwienie'],
            ['skrobię', 'roztwór jodu', 'granatowe zabarwienie'],
            ['białka', '$Cu(OH)2$ i zasada', 'fioletowe zabarwienie'],
          ),
        ],
      },
      {
        heading: 'Jak się uczyć',
        blocks: [
          steps('Przejrzyj podsumowania tematów i zaznacz te, które budzą wątpliwości.', 'Wróć do pełnego materiału i przeanalizuj przykłady z kartką w ręku.', 'Rozwiąż quiz bez zaglądania do notatek.', 'Po kilku dniach powtórz quiz. Odstępy pomagają utrwalić wiedzę.'),
          p('Aktualny zakres wymagań sprawdzaj zawsze w informatorze Centralnej Komisji Egzaminacyjnej. Ten przegląd go nie zastępuje.'),
        ],
      },
    ],
    definitions: [
      { term: 'Obserwacja', text: 'To, co widać, słychać lub czuć w doświadczeniu, np. „wydziela się bezbarwny gaz”. Bez nazw substancji.' },
      { term: 'Wniosek', text: 'Interpretacja obserwacji, np. „w reakcji powstał wodór”.' },
    ],
    formulas: [
      { expr: 'n = \\frac{m}{M} = \\frac{V}{22,4 dm³/mol} = \\frac{N}{N_{A}}', text: 'liczba moli (objętość dotyczy gazu w warunkach normalnych)' },
      { expr: 'C_{p} = \\frac{m_{s}}{m_{r}} · 100%', text: 'stężenie procentowe' },
      { expr: 'C_{m} = \\frac{n}{V}', text: 'stężenie molowe' },
      { expr: 'pH = -log[H^{+}]', text: 'pH roztworu' },
      { expr: 'pV = nRT', text: 'równanie Clapeyrona; T w kelwinach, R = 83,14 hPa · dm³/(mol · K)' },
    ],
    examples: [
      {
        problem: 'Zmieszano 100 cm³ HCl o stężeniu 0,3 mol/dm³ i 100 cm³ NaOH o stężeniu 0,1 mol/dm³. Oblicz pH, przyjmując, że objętości się sumują.',
        steps: [
          'n(HCl) = 0,1 · 0,3 = 0,03 mol, n(NaOH) = 0,1 · 0,1 = 0,01 mol.',
          'Po zobojętnieniu zostaje 0,02 mol jonów $H^{+}$ w 0,2 dm³ roztworu.',
          '$[H^{+}]$ = 0,02 : 0,2 = 0,1 mol/dm³.',
          'pH = −log 0,1 = 1.',
        ],
        answer: 'pH = 1',
      },
      {
        problem: 'Jaką objętość wodoru (warunki normalne) otrzymamy z 6,5 g cynku i nadmiaru kwasu solnego?',
        steps: ['$Zn + 2 HCl -> ZnCl2 + H2↑$', 'n(Zn) = 6,5 : 65 = 0,1 mol, tyle samo powstaje wodoru.', 'V = 0,1 · 22,4 = 2,24 dm³.'],
        answer: '2,24 dm³',
      },
    ],
    summary: [
      'Zacznij od uzgodnionego równania i przejdź na mole.',
      'Oddzielaj obserwacje od wniosków.',
      'Sprawdzaj bilans atomów, ładunków i elektronów.',
      'Powtarzaj w odstępach, a nie wszystko jednego wieczoru.',
    ],
  },
}

export default content
