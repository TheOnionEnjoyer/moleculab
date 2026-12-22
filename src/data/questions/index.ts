import type { QuizQuestion } from '../types'
import * as klasa1 from './klasa1'
import * as klasa2 from './klasa2'
import * as klasa3 from './klasa3'
import * as klasa4 from './klasa4'

export const questionsByQuiz: Readonly<Record<string, readonly QuizQuestion[]>> = {
  'podstawowe-pojecia': klasa1.podstawowePojecia,
  'budowa-atomu': klasa1.budowaAtomu,
  'uklad-okresowy': klasa1.ukladOkresowy,
  'wiazania-chemiczne': klasa1.wiazaniaChemiczne,
  'reakcje-chemiczne': klasa1.reakcjeChemiczne,
  'mol-i-masa-molowa': klasa1.molIMasaMolowa,
  roztwory: klasa2.roztwory,
  'kwasy-i-zasady': klasa2.kwasyIZasady,
  sole: klasa2.sole,
  'redoks-i-elektrochemia': klasa3.redoksIElektrochemia,
  'szybkosc-i-rownowaga': klasa3.szybkoscIRownowaga,
  'chemia-organiczna': klasa3.chemiaOrganiczna,
  'bioczasteczki-i-polimery': klasa4.bioczasteczkiIPolimery,
  'wielka-powtorka': klasa4.wielkaPowtorka,
}
