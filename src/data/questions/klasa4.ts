import { defineQuestions } from './question'

export const bioczasteczkiIPolimery = defineQuestions('bioczasteczki-i-polimery', [
  {
    text: 'Jak nazywa się ester powstający z kwasu etanowego i metanolu?',
    correct: 'Etanian metylu',
    distractors: ['Metanian etylu', 'Etanian etylu', 'Metanian metylu'],
    explanation: 'Pierwszy człon nazwy pochodzi od kwasu (etanian), drugi od alkoholu (metylu). Wzór: $CH3COOCH3$.',
  },
  {
    text: 'Jaki odczyn ma wodny roztwór metyloaminy $CH3NH2$?',
    correct: 'Zasadowy',
    distractors: ['Kwasowy', 'Obojętny', 'Zależny od barwy wskaźnika'],
    explanation: 'Atom azotu przyłącza proton od wody i powstają jony $OH^{-}$.',
  },
  {
    text: 'Jaka cząsteczka odłącza się przy tworzeniu wiązania peptydowego?',
    correct: '$H2O$',
    distractors: ['$NH3$', '$CO2$', '$H2$'],
    explanation: 'Grupa karboksylowa jednego aminokwasu reaguje z aminową drugiego i wydziela się woda.',
  },
  {
    text: 'Co niszczy denaturacja białka?',
    correct: 'Strukturę przestrzenną',
    distractors: ['Kolejność aminokwasów', 'Wszystkie wiązania peptydowe', 'Pierścienie aromatyczne'],
    explanation: 'Zniszczeniu ulegają struktury wyższych rzędów. Wiązania peptydowe i kolejność aminokwasów pozostają bez zmian.',
  },
  {
    text: 'Który cukier nie daje dodatniego wyniku próby Trommera?',
    correct: 'Sacharoza',
    distractors: ['Glukoza', 'Fruktoza', 'Maltoza'],
    explanation: 'Sacharoza nie jest cukrem redukującym. Wynik będzie dodatni dopiero po jej hydrolizie.',
  },
  {
    text: 'Kroplę roztworu jodu naniesiono na plaster ziemniaka i pojawiła się granatowa plama. Co wykryto?',
    correct: 'Skrobię',
    distractors: ['Białko', 'Glukozę', 'Tłuszcz'],
    explanation: 'Jod tworzy ze skrobią kompleks o granatowej barwie.',
  },
  {
    text: 'Jakie produkty daje ogrzewanie tłuszczu z roztworem NaOH?',
    correct: 'Glicerol i mydło',
    distractors: ['Glicerol i wodór', 'Glukozę i mydło', 'Etanol i kwasy tłuszczowe'],
    explanation: 'To zmydlanie, czyli zasadowa hydroliza estru. Powstają glicerol i sole sodowe kwasów tłuszczowych.',
  },
  {
    text: 'Z jakiego monomeru powstaje ten polimer?',
    formula: '[–CH2–CHCl–]_{n}',
    correct: '$CH2=CHCl$',
    distractors: ['$CH3–CH2Cl$', '$CH2=CH2$', '$CHCl=CHCl$'],
    explanation: 'Mer powstał przez rozerwanie wiązania podwójnego w chloroetenie (chlorku winylu). Polimer to PVC.',
  },
])

export const wielkaPowtorka = defineQuestions('wielka-powtorka', [
  {
    text: 'Które drobiny mają taką samą konfigurację elektronową?',
    correct: '$Na^{+}$ i $Ne$',
    distractors: ['$Na$ i $Ne$', '$Cl^{-}$ i $Ne$', '$Mg^{2+}$ i $Ar$'],
    explanation: '$Na^{+}$ ma 11 − 1 = 10 elektronów, tyle samo co neon. Jon $Cl^{-}$ ma 18, a $Mg^{2+}$ 10, podczas gdy argon ma 18.',
  },
  {
    text: 'Ile dm³ wodoru (warunki normalne) powstanie z 4,8 g magnezu i nadmiaru kwasu solnego? (Mg = 24)',
    formula: 'Mg + 2 HCl -> MgCl2 + H2',
    correct: '4,48 dm³',
    distractors: ['2,24 dm³', '8,96 dm³', '22,4 dm³'],
    explanation: 'n(Mg) = 4,8 : 24 = 0,2 mol, tyle samo powstaje wodoru. V = 0,2 · 22,4 = 4,48 dm³.',
  },
  {
    text: 'Zmieszano równe objętości HCl i NaOH, oba o stężeniu 0,1 mol/dm³. Jakie jest pH roztworu (25 °C)?',
    correct: '7',
    distractors: ['1', '13', '0'],
    explanation: 'Reagują równe liczby moli mocnego kwasu i mocnej zasady. Powstaje roztwór NaCl, który nie ulega hydrolizie.',
  },
  {
    text: 'Jaki współczynnik stoi przed $HNO3$ w poprawnie uzgodnionym równaniu reakcji miedzi z rozcieńczonym kwasem azotowym(V)?',
    formula: '3 Cu + … HNO3 -> 3 Cu(NO3)2 + 2 NO + 4 H2O',
    correct: '8',
    distractors: ['2', '4', '6'],
    explanation: '6 atomów azotu trafia do soli, a 2 do NO, razem 8. Zgadza się też wodór: 8 atomów w 4 cząsteczkach wody.',
  },
  {
    text: 'Reakcja w kierunku produktów jest egzotermiczna. Co stanie się ze stałą równowagi po podwyższeniu temperatury?',
    correct: 'Zmaleje',
    distractors: ['Wzrośnie', 'Nie zmieni się', 'Stanie się równa 0'],
    explanation: 'Ogrzewanie sprzyja reakcji endotermicznej, czyli powrotnej. Produktów w równowadze jest mniej, a stała maleje.',
  },
  {
    text: 'Związek X odbarwia wodę bromową i reaguje z $NaHCO3$ z wydzieleniem gazu. Co to może być?',
    correct: 'Kwas propenowy $CH2=CH–COOH$',
    distractors: ['Kwas propanowy $C2H5COOH$', 'Propen $CH2=CH–CH3$', 'Propan-1-ol $C3H7OH$'],
    explanation: 'Odbarwienie wskazuje na wiązanie podwójne, a wydzielanie $CO2$ na grupę karboksylową. Oba warunki spełnia tylko kwas propenowy.',
  },
  {
    text: 'Który roztwór ma odczyn kwasowy?',
    correct: '$NH4Cl$',
    distractors: ['$NaCl$', '$Na2CO3$', '$KNO3$'],
    explanation: 'Kation amonu pochodzi od słabej zasady i reaguje z wodą: $NH4^{+} + H2O <=> NH3 + H3O^{+}$.',
  },
  {
    text: 'Które zdanie jest wnioskiem, a nie obserwacją?',
    correct: 'W reakcji wydzielił się wodór',
    distractors: ['Pojawiły się pęcherzyki bezbarwnego gazu', 'Roztwór zmienił barwę na zieloną', 'Na dnie probówki pojawił się biały osad'],
    explanation: 'Nazwanie gazu wymaga interpretacji, więc jest wnioskiem. Obserwacja opisuje tylko to, co widać, słychać lub czuć.',
  },
])
