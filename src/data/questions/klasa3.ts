import { defineQuestions } from './question'

export const redoksIElektrochemia = defineQuestions('redoks-i-elektrochemia', [
  {
    text: 'Która substancja jest w tej reakcji reduktorem?',
    formula: 'Fe2O3 + 3 CO -> 2 Fe + 3 CO2',
    correct: '$CO$',
    distractors: ['$Fe2O3$', '$Fe$', '$CO2$'],
    explanation: 'Węgiel zmienia stopień utlenienia z +II na +IV, czyli oddaje elektrony. Tlenek węgla(II) jest więc reduktorem.',
  },
  {
    text: 'Która reakcja jest reakcją redoks?',
    correct: '$2 Mg + O2 -> 2 MgO$',
    distractors: ['$NaOH + HCl -> NaCl + H2O$', '$AgNO3 + KCl -> AgCl + KNO3$', '$CaO + CO2 -> CaCO3$'],
    explanation: 'Magnez przechodzi z 0 na +II, a tlen z 0 na −II. W pozostałych reakcjach stopnie utlenienia się nie zmieniają.',
  },
  {
    text: 'Ile elektronów przyjmuje jon $MnO4^{-}$, gdy redukuje się do $Mn^{2+}$?',
    correct: '5',
    distractors: ['2', '3', '7'],
    explanation: 'Mangan zmienia stopień utlenienia z +VII na +II, więc przyjmuje 5 elektronów.',
  },
  {
    text: 'Co zachodzi na anodzie ogniwa galwanicznego?',
    correct: 'Utlenianie',
    distractors: ['Redukcja', 'Zobojętnianie', 'Strącanie osadu'],
    explanation: 'Na anodzie zawsze zachodzi utlenianie, zarówno w ogniwie, jak i w elektrolizerze.',
  },
  {
    text: 'Oblicz standardową SEM ogniwa zbudowanego z półogniw: E°($Fe^{2+}/Fe$) = −0,44 V i E°($Ag^{+}/Ag$) = +0,80 V.',
    correct: '1,24 V',
    distractors: ['0,36 V', '−1,24 V', '2,04 V'],
    explanation: 'Katodą jest srebro (wyższy potencjał): 0,80 − (−0,44) = 1,24 V. Potencjałów nie mnoży się przez współczynniki.',
  },
  {
    text: 'Co wydziela się na katodzie podczas elektrolizy wodnego roztworu $NaCl$ na elektrodach grafitowych?',
    correct: 'Wodór',
    distractors: ['Sód', 'Chlor', 'Tlen'],
    explanation: 'Jony sodu nie redukują się w roztworze wodnym. Redukcji ulega woda i wydziela się wodór. Chlor powstaje na anodzie.',
  },
  {
    text: 'Dlaczego cynk chroni stal nawet wtedy, gdy powłoka jest zarysowana?',
    correct: 'Ma niższy potencjał i utlenia się zamiast żelaza',
    distractors: ['Ma wyższy potencjał i odpycha tlen', 'Reaguje z żelazem, tworząc trwałą sól', 'Jest całkowicie obojętny chemicznie'],
    explanation: 'Cynk jest aktywniejszy od żelaza, w mikroogniwie staje się więc anodą i koroduje pierwszy.',
  },
])

export const szybkoscIRownowaga = defineQuestions('szybkosc-i-rownowaga', [
  {
    text: 'Jak katalizator przyspiesza reakcję?',
    correct: 'Umożliwia przebieg o niższej energii aktywacji',
    distractors: ['Zwiększa energię substratów', 'Przesuwa równowagę w stronę produktów', 'Zwiększa efekt cieplny reakcji'],
    explanation: 'Dzięki niższej energii aktywacji więcej zderzeń jest skutecznych. Efekt cieplny i położenie równowagi się nie zmieniają.',
  },
  {
    text: 'Jak zmieni się szybkość reakcji, gdy stężenie $NO$ wzrośnie trzykrotnie, a stężenie $O2$ się nie zmieni?',
    formula: 'v = k · [NO]^{2} · [O_{2}]',
    correct: 'Wzrośnie 9 razy',
    distractors: ['Wzrośnie 3 razy', 'Wzrośnie 6 razy', 'Nie zmieni się'],
    explanation: 'Stężenie NO występuje w drugiej potędze, więc szybkość wzrośnie $3^{2}$ = 9 razy.',
  },
  {
    text: 'Współczynnik temperaturowy reakcji wynosi 2. Ile razy wzrośnie jej szybkość po ogrzaniu o 40 °C?',
    correct: '16 razy',
    distractors: ['4 razy', '8 razy', '80 razy'],
    explanation: '40 : 10 = 4, więc szybkość wzrośnie $2^{4}$ = 16 razy.',
  },
  {
    text: 'W którą stronę przesunie się równowaga po zwiększeniu ciśnienia przez zmniejszenie objętości?',
    formula: 'N2 + 3 H2 <=> 2 NH3',
    correct: 'W stronę amoniaku',
    distractors: ['W stronę azotu i wodoru', 'Nie przesunie się', 'Najpierw w lewo, potem w prawo'],
    explanation: 'Układ dąży do zmniejszenia liczby moli gazów. Po prawej są 2 mole, po lewej 4, więc faworyzowany jest amoniak.',
  },
  {
    text: 'Co zmienia wartość stałej równowagi danej reakcji?',
    correct: 'Temperatura',
    distractors: ['Dodanie substratu', 'Ciśnienie', 'Katalizator'],
    explanation: 'Stała równowagi zależy tylko od temperatury. Pozostałe czynniki mogą co najwyżej zmienić skład mieszaniny lub czas dojścia do równowagi.',
  },
  {
    text: 'W równowadze: [$H2$] = 0,1, [$I2$] = 0,1, [$HI$] = 0,8 mol/dm³. Ile wynosi stała równowagi?',
    formula: 'H2 + I2 <=> 2 HI',
    correct: '64',
    distractors: ['8', '80', '0,016'],
    explanation: '$K_{c} = \\frac{0,8^{2}}{0,1 · 0,1} = \\frac{0,64}{0,01}$ = 64.',
  },
])

export const chemiaOrganiczna = defineQuestions('chemia-organiczna', [
  {
    text: 'Jaki wzór sumaryczny ma alkan o 5 atomach węgla?',
    correct: '$C5H12$',
    distractors: ['$C5H10$', '$C5H8$', '$C5H14$'],
    explanation: 'Wzór ogólny alkanów to $C_{n}H_{2n+2}$. Dla n = 5 liczba atomów wodoru wynosi 12.',
  },
  {
    text: 'Który związek odbarwi wodę bromową?',
    correct: 'Propen',
    distractors: ['Propan', 'Heksan', 'Metan'],
    explanation: 'Propen ma wiązanie podwójne i przyłącza brom. Pozostałe związki to alkany, które w ciemności nie reagują z wodą bromową.',
  },
  {
    text: 'Ile izomerów łańcuchowych ma związek o wzorze $C4H10$?',
    correct: '2',
    distractors: ['1', '3', '4'],
    explanation: 'Są to butan i 2-metylopropan.',
  },
  {
    text: 'Jaki jest typ tej reakcji?',
    formula: 'CH2=CH2 + HCl -> CH3–CH2Cl',
    correct: 'Addycja',
    distractors: ['Substytucja', 'Eliminacja', 'Polimeryzacja'],
    explanation: 'Cząsteczka HCl przyłącza się do wiązania podwójnego i powstaje jeden produkt.',
  },
  {
    text: 'Co powstaje w wyniku łagodnego utlenienia propan-2-olu tlenkiem miedzi(II)?',
    correct: 'Propanon',
    distractors: ['Propanal', 'Kwas propanowy', 'Propen'],
    explanation: 'Alkohole II-rzędowe utleniają się do ketonów. Propanal powstałby z alkoholu I-rzędowego, propan-1-olu.',
  },
  {
    text: 'Który związek da lustro srebrne w próbie Tollensa?',
    correct: 'Etanal',
    distractors: ['Etanol', 'Propanon', 'Kwas etanowy'],
    explanation: 'Aldehydy są reduktorami i redukują srebro(I) do metalicznego srebra. Etanol, propanon i kwas etanowy nie dają tej próby.',
  },
  {
    text: 'Co powoduje pienienie się octu po dodaniu sody oczyszczonej?',
    formula: 'CH3COOH + NaHCO3 -> CH3COONa + H2O + …',
    correct: '$CO2$',
    distractors: ['$H2$', '$O2$', '$CO$'],
    explanation: 'Kwas octowy jest mocniejszy od węglowego i wypiera go z soli. Kwas węglowy rozkłada się na wodę i dwutlenek węgla.',
  },
  {
    text: 'Dlaczego etanol wrze w znacznie wyższej temperaturze niż propan o zbliżonej masie molowej?',
    correct: 'Między cząsteczkami etanolu tworzą się wiązania wodorowe',
    distractors: ['Etanol zawiera wiązania jonowe', 'Etanol ma dłuższy łańcuch węglowy', 'Propan jest związkiem nienasyconym'],
    explanation: 'Grupa –OH umożliwia tworzenie wiązań wodorowych. Do ich pokonania potrzeba dodatkowej energii.',
  },
])
