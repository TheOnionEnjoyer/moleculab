import { defineQuestions } from './question'

export const roztwory = defineQuestions('roztwory', [
  {
    text: 'W 95 g wody rozpuszczono 5 g soli. Jakie jest stężenie procentowe roztworu?',
    correct: '5%',
    distractors: ['5,3%', '9,5%', '0,5%'],
    explanation: 'Masa roztworu to 95 + 5 = 100 g, więc stężenie wynosi 5 : 100 · 100% = 5%.',
  },
  {
    text: 'W 500 cm³ roztworu znajduje się 0,1 mola substancji. Jakie jest stężenie molowe?',
    correct: '0,2 mol/dm³',
    distractors: ['0,05 mol/dm³', '0,0002 mol/dm³', '0,5 mol/dm³'],
    explanation: '500 cm³ = 0,5 dm³, więc $C_{m}$ = 0,1 : 0,5 = 0,2 mol/dm³.',
  },
  {
    text: 'Do 200 g roztworu 10-procentowego dolano 200 g wody. Jakie stężenie ma nowy roztwór?',
    correct: '5%',
    distractors: ['2,5%', '10%', '20%'],
    explanation: 'Masa substancji się nie zmieniła: 20 g. Masa roztworu wzrosła do 400 g. 20 : 400 · 100% = 5%.',
  },
  {
    text: 'Co stanie się z rozpuszczalnością tlenu w wodzie, gdy woda się ogrzeje?',
    correct: 'Zmaleje',
    distractors: ['Wzrośnie', 'Nie zmieni się', 'Zależy to tylko od objętości wody'],
    explanation: 'Rozpuszczalność gazów w wodzie maleje ze wzrostem temperatury. Dlatego w ciepłej wodzie rybom może brakować tlenu.',
  },
  {
    text: 'Rozpuszczalność soli w danej temperaturze to 40 g na 100 g wody. Do 50 g wody wsypano 25 g tej soli. Ile się nie rozpuści?',
    correct: '5 g',
    distractors: ['0 g', '15 g', '20 g'],
    explanation: 'W 50 g wody rozpuści się najwyżej 20 g soli. Pozostanie 25 − 20 = 5 g.',
  },
  {
    text: 'Który układ wykazuje efekt Tyndalla?',
    correct: 'Mleko rozcieńczone wodą',
    distractors: ['Roztwór soli kuchennej', 'Roztwór cukru', 'Woda destylowana'],
    explanation: 'Mleko zawiera cząstki koloidalne, które rozpraszają światło. Roztwory właściwe tego nie robią.',
  },
])

export const kwasyIZasady = defineQuestions('kwasy-i-zasady', [
  {
    text: 'Który kwas jest kwasem beztlenowym?',
    correct: '$HCl$',
    distractors: ['$HNO3$', '$H2SO3$', '$H3PO4$'],
    explanation: 'Kwas chlorowodorowy nie zawiera atomów tlenu. Pozostałe są kwasami tlenowymi.',
  },
  {
    text: 'Roztwór zabarwił fenoloftaleinę na malinowo. Jaki ma odczyn?',
    correct: 'Zasadowy',
    distractors: ['Kwasowy', 'Obojętny', 'Nie da się tego stwierdzić'],
    explanation: 'Fenoloftaleina jest bezbarwna w roztworach kwasowych i obojętnych, a malinowa w zasadowych.',
  },
  {
    text: 'Jakie pH ma kwas solny o stężeniu 0,001 mol/dm³?',
    correct: '3',
    distractors: ['1', '11', '0,001'],
    explanation: 'HCl jest mocnym kwasem, więc stężenie jonów wodorowych wynosi $10^{-3}$ mol/dm³, a pH = 3.',
  },
  {
    text: 'Który metal nie wypiera wodoru z kwasu solnego?',
    correct: 'Miedź',
    distractors: ['Cynk', 'Magnez', 'Żelazo'],
    explanation: 'Miedź jest mniej aktywna od wodoru (jej potencjał standardowy jest dodatni), więc nie wypiera go z kwasu solnego.',
  },
  {
    text: 'Który wodorotlenek reaguje zarówno z kwasami, jak i z mocnymi zasadami?',
    correct: '$Al(OH)3$',
    distractors: ['$NaOH$', '$Mg(OH)2$', '$Ca(OH)2$'],
    explanation: 'Wodorotlenek glinu jest amfoteryczny. Pozostałe mają charakter zasadowy.',
  },
  {
    text: 'Jaki gaz powoduje zmętnienie wody wapiennej?',
    formula: 'Ca(OH)2 + … -> CaCO3↓ + H2O',
    correct: '$CO2$',
    distractors: ['$O2$', '$H2$', '$N2$'],
    explanation: 'Dwutlenek węgla tworzy z wodorotlenkiem wapnia trudno rozpuszczalny węglan wapnia. To sposób wykrywania $CO2$.',
  },
  {
    text: 'Ile razy większe jest stężenie jonów $H^{+}$ w roztworze o pH 2 niż w roztworze o pH 5?',
    correct: '1000 razy',
    distractors: ['3 razy', '30 razy', '100 razy'],
    explanation: 'Skala pH jest logarytmiczna. Różnica trzech jednostek oznacza $10^{3}$ = 1000 razy.',
  },
])

export const sole = defineQuestions('sole', [
  {
    text: 'Jaki wzór ma siarczan(VI) glinu?',
    correct: '$Al2(SO4)3$',
    distractors: ['$AlSO4$', '$Al3(SO4)2$', '$Al2(SO3)3$'],
    explanation: 'Jony $Al^{3+}$ i $SO4^{2-}$ łączą się w stosunku 2 : 3, żeby ładunki się zrównoważyły.',
  },
  {
    text: 'Jak nazywa się sól o wzorze $NaHCO3$?',
    correct: 'Wodorowęglan sodu',
    distractors: ['Węglan sodu', 'Mrówczan sodu', 'Wodorotlenek sodu'],
    explanation: 'Tylko jeden z dwóch atomów wodoru kwasu węglowego został zastąpiony sodem, to więc wodorosól. W kuchni znasz ją jako sodę oczyszczoną.',
  },
  {
    text: 'Która para roztworów utworzy po zmieszaniu osad?',
    correct: '$AgNO3$ i $NaCl$',
    distractors: ['$KNO3$ i $NaCl$', '$NaNO3$ i $KCl$', '$NH4Cl$ i $NaNO3$'],
    explanation: 'Powstaje trudno rozpuszczalny chlorek srebra: $Ag^{+} + Cl^{-} -> AgCl↓$. W pozostałych parach wszystkie możliwe sole są dobrze rozpuszczalne.',
  },
  {
    text: 'Co zaobserwujesz po zanurzeniu żelaznego gwoździa w niebieskim roztworze $CuSO4$?',
    correct: 'Gwóźdź pokryje się czerwonobrązowym nalotem',
    distractors: ['Nie zajdą żadne zmiany', 'Wydzieli się brunatny gaz', 'Roztwór stanie się malinowy'],
    explanation: 'Żelazo jest aktywniejsze od miedzi i wypiera ją z roztworu: $Fe + CuSO4 -> FeSO4 + Cu$.',
  },
  {
    text: 'Jaki odczyn ma wodny roztwór węglanu sodu $Na2CO3$?',
    correct: 'Zasadowy',
    distractors: ['Kwasowy', 'Obojętny', 'Zależny tylko od temperatury'],
    explanation: 'To sól słabego kwasu i mocnej zasady. Aniony węglanowe reagują z wodą: $CO3^{2-} + H2O <=> HCO3^{-} + OH^{-}$.',
  },
  {
    text: 'Które równanie jonowe skrócone opisuje reakcję $BaCl2$ z $Na2SO4$?',
    correct: '$Ba^{2+} + SO4^{2-} -> BaSO4↓$',
    distractors: ['$Na^{+} + Cl^{-} -> NaCl↓$', '$Ba^{2+} + 2 Cl^{-} -> BaCl2↓$', '$2 Na^{+} + SO4^{2-} -> Na2SO4↓$'],
    explanation: 'Osadem jest siarczan(VI) baru. Jony sodu i chlorkowe pozostają w roztworze, dlatego się je pomija.',
  },
  {
    text: 'Jaki procent masy gipsu $CaSO4·2H2O$ stanowi woda? (Ca = 40, S = 32, O = 16, H = 1)',
    correct: 'ok. 20,9%',
    distractors: ['ok. 10,5%', 'ok. 26,5%', 'ok. 36,0%'],
    explanation: 'M = 136 + 2 · 18 = 172 g/mol. 36 : 172 · 100% ≈ 20,9%.',
  },
])
