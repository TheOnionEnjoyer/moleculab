import { defineQuestions } from './question'

export const podstawowePojecia = defineQuestions('podstawowe-pojecia', [
  {
    text: 'Który z przykładów jest związkiem chemicznym?',
    correct: 'Dwutlenek węgla',
    distractors: ['Powietrze', 'Mosiądz', 'Azot'],
    explanation: '$CO2$ ma stały skład i zawiera atomy dwóch pierwiastków. Powietrze i mosiądz to mieszaniny, a azot jest pierwiastkiem.',
  },
  {
    text: 'Która przemiana jest reakcją chemiczną?',
    correct: 'Rdzewienie żelaza',
    distractors: ['Topnienie lodu', 'Rozpuszczanie cukru w wodzie', 'Sublimacja jodu'],
    explanation: 'Podczas rdzewienia powstają nowe substancje. W pozostałych przykładach zmienia się tylko stan skupienia lub rozdrobnienie substancji.',
  },
  {
    text: 'Jaką metodą najlepiej rozdzielić mieszaninę wody i etanolu?',
    correct: 'Destylacją',
    distractors: ['Sączeniem', 'Dekantacją', 'Magnesem'],
    explanation: 'Obie ciecze mieszają się ze sobą, ale różnią się temperaturą wrzenia. Destylacja wykorzystuje tę różnicę. Zwykłą destylacją nie uzyska się jednak całkowicie bezwodnego etanolu.',
  },
  {
    text: 'Ile atomów tlenu opisuje podany zapis?',
    formula: '3 H2SO4',
    correct: '12',
    distractors: ['4', '7', '3'],
    explanation: 'Jedna cząsteczka zawiera 4 atomy tlenu, a cząsteczek jest 3, więc 3 · 4 = 12.',
  },
  {
    text: 'Co odróżnia mieszaninę od związku chemicznego?',
    correct: 'Jej składniki można rozdzielić metodami fizycznymi',
    distractors: ['Zawsze jest niejednorodna', 'Ma ściśle określony skład', 'Zawiera tylko jeden rodzaj atomów'],
    explanation: 'Składniki mieszaniny zachowują swoje właściwości, więc można je rozdzielić bez reakcji chemicznej. Mieszaniny bywają też jednorodne, np. roztwory.',
  },
  {
    text: 'Co oznacza zapis $2 N$?',
    correct: 'Dwa pojedyncze atomy azotu',
    distractors: ['Jedną cząsteczkę azotu', 'Dwie cząsteczki azotu', 'Jeden atom o wartościowości II'],
    explanation: 'Współczynnik przed symbolem mówi o liczbie osobnych atomów. Cząsteczkę azotu zapisujemy jako $N2$.',
  },
])

export const budowaAtomu = defineQuestions('budowa-atomu', [
  {
    text: 'Ile neutronów znajduje się w jądrze tego atomu?',
    formula: '^{23}_{11}Na',
    correct: '12',
    distractors: ['11', '23', '34'],
    explanation: 'Liczba neutronów to A − Z, czyli 23 − 11 = 12.',
  },
  {
    text: 'Co decyduje o tym, jakim pierwiastkiem jest dany atom?',
    correct: 'Liczba protonów',
    distractors: ['Liczba neutronów', 'Liczba masowa', 'Liczba elektronów walencyjnych'],
    explanation: 'Liczba protonów (atomowa) jest charakterystyczna dla pierwiastka. Liczba neutronów i elektronów może się zmieniać w izotopach i jonach.',
  },
  {
    text: 'Ile elektronów ma jon $S^{2-}$? Liczba atomowa siarki wynosi 16.',
    correct: '18',
    distractors: ['14', '16', '32'],
    explanation: 'Atom siarki ma 16 elektronów. Ładunek 2− oznacza, że przyjął dwa dodatkowe: 16 + 2 = 18.',
  },
  {
    text: 'Która para to izotopy tego samego pierwiastka?',
    correct: '$^{12}_{6}C$ i $^{14}_{6}C$',
    distractors: ['$^{14}_{6}C$ i $^{14}_{7}N$', '$^{40}_{18}Ar$ i $^{40}_{20}Ca$', '$^{16}_{8}O$ i $^{32}_{16}S$'],
    explanation: 'Izotopy mają tę samą liczbę protonów, a różną liczbę masową. Pozostałe pary to różne pierwiastki.',
  },
  {
    text: 'Która konfiguracja elektronowa opisuje atom tlenu (Z = 8) w stanie podstawowym?',
    correct: '$1s^{2} 2s^{2} 2p^{4}$',
    distractors: ['$1s^{2} 2s^{2} 2p^{6}$', '$1s^{2} 2s^{4} 2p^{2}$', '$1s^{2} 2p^{6}$'],
    explanation: 'Tlen ma 8 elektronów: 2 + 2 + 4. Podpowłoka s mieści najwyżej 2 elektrony i zapełnia się przed podpowłoką p tej samej powłoki.',
  },
  {
    text: 'Okres półtrwania izotopu wynosi 5 dni. Ile z 80 mg tego izotopu zostanie po 15 dniach?',
    correct: '10 mg',
    distractors: ['20 mg', '26,7 mg', '40 mg'],
    explanation: '15 dni to 3 okresy półtrwania: 80 → 40 → 20 → 10 mg.',
  },
])

export const ukladOkresowy = defineQuestions('uklad-okresowy', [
  {
    text: 'O czym mówi numer okresu, w którym leży pierwiastek?',
    correct: 'O liczbie powłok elektronowych',
    distractors: ['O liczbie elektronów walencyjnych', 'O liczbie neutronów', 'O liczbie izotopów'],
    explanation: 'Pierwiastki trzeciego okresu mają trzy powłoki elektronowe. O liczbie elektronów walencyjnych informuje grupa.',
  },
  {
    text: 'Ile elektronów walencyjnych ma pierwiastek z 15. grupy?',
    correct: '5',
    distractors: ['3', '10', '15'],
    explanation: 'W grupach 13–18 od numeru grupy odejmujemy 10, więc 15 − 10 = 5.',
  },
  {
    text: 'Który pierwiastek jest najbardziej elektroujemny?',
    correct: 'Fluor',
    distractors: ['Tlen', 'Chlor', 'Frans'],
    explanation: 'Elektroujemność rośnie w okresie w prawo i w grupie ku górze. Największą wartość, 4,0 w skali Paulinga, ma fluor.',
  },
  {
    text: 'Jak zmienia się promień atomu w okresie, gdy idziemy od lewej do prawej?',
    correct: 'Maleje, bo rośnie ładunek jądra przy tej samej liczbie powłok',
    distractors: ['Rośnie, bo przybywa elektronów', 'Rośnie, bo przybywa powłok', 'Nie zmienia się, bo liczba powłok jest stała'],
    explanation: 'Większy ładunek jądra silniej przyciąga elektrony, a nowe powłoki w obrębie okresu nie powstają.',
  },
  {
    text: 'Który z litowców reaguje z wodą najgwałtowniej?',
    correct: 'Potas',
    distractors: ['Lit', 'Sód', 'Wszystkie tak samo'],
    explanation: 'Aktywność litowców rośnie w dół grupy. Elektron walencyjny potasu jest najdalej od jądra i najłatwiej się odrywa.',
  },
  {
    text: 'Która reakcja może zajść?',
    correct: '$Cl2 + 2 NaBr -> 2 NaCl + Br2$',
    distractors: ['$I2 + 2 NaCl -> 2 NaI + Cl2$', '$Br2 + 2 NaF -> 2 NaBr + F2$', '$I2 + 2 NaBr -> 2 NaI + Br2$'],
    explanation: 'Aktywność fluorowców maleje w dół grupy. Chlor jest aktywniejszy od bromu, więc wypiera go z roztworu soli. Reakcje w drugą stronę nie zachodzą.',
  },
])

export const wiazaniaChemiczne = defineQuestions('wiazania-chemiczne', [
  {
    text: 'Jakie wiązanie występuje w chlorku sodu?',
    correct: 'Jonowe',
    distractors: ['Kowalencyjne niespolaryzowane', 'Kowalencyjne spolaryzowane', 'Metaliczne'],
    explanation: 'Sód (metal) oddaje elektron chlorowi (niemetalowi). Różnica elektroujemności wynosi około 2,1.',
  },
  {
    text: 'W której cząsteczce wiązania są kowalencyjne niespolaryzowane?',
    correct: '$N2$',
    distractors: ['$HCl$', '$H2O$', '$NH3$'],
    explanation: 'W $N2$ łączą się dwa jednakowe atomy, więc żaden nie przyciąga elektronów mocniej.',
  },
  {
    text: 'Dlaczego cząsteczka $CO2$ jest niepolarna?',
    correct: 'Jest liniowa i momenty dipolowe wiązań się znoszą',
    distractors: ['Jej wiązania są niespolaryzowane', 'Zawiera wiązania jonowe', 'Węgiel i tlen mają równą elektroujemność'],
    explanation: 'Wiązania C=O są spolaryzowane, ale zwrócone w przeciwne strony. Sumaryczny moment dipolowy wynosi zero.',
  },
  {
    text: 'Co najlepiej tłumaczy wysoką temperaturę wrzenia wody w porównaniu z $H2S$?',
    correct: 'Wiązania wodorowe między cząsteczkami wody',
    distractors: ['Większa masa cząsteczkowa wody', 'Wiązania jonowe w cząsteczce wody', 'Potrójne wiązanie między O i H'],
    explanation: 'Cząsteczki wody silnie przyciągają się wiązaniami wodorowymi. Masa cząsteczkowa wody jest mniejsza niż siarkowodoru, więc nie ona o tym decyduje.',
  },
  {
    text: 'Jaki stopień utlenienia ma siarka w $H2SO4$?',
    correct: '+VI',
    distractors: ['+IV', '−II', '+II'],
    explanation: '2 · (+1) + x + 4 · (−2) = 0, więc x = +6.',
  },
  {
    text: 'Ile wspólnych par elektronowych łączy atomy w cząsteczce azotu $N2$?',
    correct: 'Trzy',
    distractors: ['Jedna', 'Dwie', 'Pięć'],
    explanation: 'Każdy atom azotu ma 5 elektronów walencyjnych i potrzebuje jeszcze trzech do oktetu. Powstaje wiązanie potrójne: jedno σ i dwa π.',
  },
  {
    text: 'Ustal wzór tlenku fosforu, w którym fosfor jest pięciowartościowy (podaj wzór najprostszy).',
    correct: '$P2O5$',
    distractors: ['$P5O2$', '$PO5$', '$P2O3$'],
    explanation: 'Wartościowości V i II przenosimy na krzyż: $P2O5$. Rzeczywiste cząsteczki tego tlenku mają wzór $P4O10$.',
  },
])

export const reakcjeChemiczne = defineQuestions('reakcje-chemiczne', [
  {
    text: 'Jakie współczynniki uzgadniają równanie $Al + O2$ → $Al2O3$? Podaj je w kolejności zapisu.',
    correct: '4, 3, 2',
    distractors: ['2, 3, 1', '2, 1, 1', '4, 6, 2'],
    explanation: '$4 Al + 3 O2 -> 2 Al2O3$. Po obu stronach są 4 atomy glinu i 6 atomów tlenu.',
  },
  {
    text: 'Jakiego typu jest ta reakcja?',
    formula: '2 H2O2 -> 2 H2O + O2',
    correct: 'Analiza (rozkład)',
    distractors: ['Synteza', 'Wymiana pojedyncza', 'Wymiana podwójna'],
    explanation: 'Z jednego substratu powstają dwa produkty, więc to reakcja analizy.',
  },
  {
    text: 'Spalono 4 g wodoru w 32 g tlenu, oba substraty przereagowały całkowicie. Ile wody powstało?',
    correct: '36 g',
    distractors: ['28 g', '32 g', '18 g'],
    explanation: 'Z prawa zachowania masy: 4 g + 32 g = 36 g.',
  },
  {
    text: 'Która reakcja zachodzi z wydzieleniem energii do otoczenia?',
    correct: 'Spalanie metanu',
    distractors: ['Termiczny rozkład wapieni', 'Fotosynteza', 'Elektroliza wody'],
    explanation: 'Spalanie jest reakcją egzotermiczną. Pozostałe procesy wymagają stałego dostarczania energii.',
  },
  {
    text: 'Ile cząsteczek tlenu potrzeba do całkowitego spalenia jednej cząsteczki propanu $C3H8$?',
    correct: '5',
    distractors: ['3', '4', '10'],
    explanation: '$C3H8 + 5 O2 -> 3 CO2 + 4 H2O$. Po prawej jest 10 atomów tlenu, czyli 5 cząsteczek $O2$.',
  },
  {
    text: 'Co powstaje w tej reakcji oprócz chlorku cynku?',
    formula: 'Zn + 2 HCl -> ZnCl2 + …',
    correct: '$H2$',
    distractors: ['$2 H$', '$H2O$', '$Cl2$'],
    explanation: 'Cynk wypiera wodór z kwasu. Gazowy wodór występuje w postaci cząsteczek $H2$.',
  },
])

export const molIMasaMolowa = defineQuestions('mol-i-masa-molowa', [
  {
    text: 'Ile wynosi masa molowa węglanu wapnia $CaCO3$? Przyjmij Ca = 40, C = 12, O = 16.',
    correct: '100 g/mol',
    distractors: ['68 g/mol', '84 g/mol', '124 g/mol'],
    explanation: '40 + 12 + 3 · 16 = 100 g/mol.',
  },
  {
    text: 'Ile moli stanowi 36 g wody?',
    correct: '2 mol',
    distractors: ['0,5 mol', '18 mol', '648 mol'],
    explanation: 'n = m : M = 36 g : 18 g/mol = 2 mol.',
  },
  {
    text: 'Jaką objętość w warunkach normalnych zajmuje 0,5 mola tlenu?',
    correct: '11,2 dm³',
    distractors: ['22,4 dm³', '44,8 dm³', '16 dm³'],
    explanation: 'V = 0,5 mol · 22,4 dm³/mol = 11,2 dm³.',
  },
  {
    text: 'Ile atomów wodoru znajduje się w 1 molu cząsteczek amoniaku $NH3$?',
    correct: '$1,806 · 10^{24}$',
    distractors: ['$6,02 · 10^{23}$', '$2,408 · 10^{24}$', '$2,007 · 10^{23}$'],
    explanation: 'W 1 molu $NH3$ są 3 mole atomów wodoru: 3 · 6,02 · 10²³ = 18,06 · 10²³ = 1,806 · 10²⁴.',
  },
  {
    text: 'Która próbka zawiera najwięcej cząsteczek?',
    correct: '4 g $H2$',
    distractors: ['32 g $O2$', '28 g $N2$', '44 g $CO2$'],
    explanation: '4 g wodoru to 2 mole. W każdym z pozostałych przypadków jest to 1 mol.',
  },
  {
    text: 'Ile gramów tlenku magnezu powstanie po spaleniu 6 g magnezu? (Mg = 24, O = 16)',
    formula: '2 Mg + O2 -> 2 MgO',
    correct: '10 g',
    distractors: ['12 g', '20 g', '6 g'],
    explanation: 'n(Mg) = 6 : 24 = 0,25 mol. Powstaje tyle samo moli MgO, czyli 0,25 · 40 = 10 g.',
  },
  {
    text: 'Zmieszano 3 mole $H2$ i 1 mol $O2$. Ile moli wody powstanie najwyżej?',
    formula: '2 H2 + O2 -> 2 H2O',
    correct: '2 mol',
    distractors: ['1 mol', '3 mol', '4 mol'],
    explanation: '1 mol tlenu reaguje z 2 molami wodoru. Tlen jest w niedomiarze, powstają więc 2 mole wody i zostaje 1 mol wodoru.',
  },
])
