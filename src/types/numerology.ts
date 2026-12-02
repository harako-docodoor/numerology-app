export type LifePathNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 11 | 22 | 33

export type Diagnosis = {
  year: number
  month: number
  day: number
  lifePathNumber: LifePathNumber
}

export type DiagnosisProfile = {
  number: LifePathNumber
  name: string
  catchphrase: string
  overview: string
  workStyle: string
  motivation: string
  stressCare: string
  relationships: string
  compatibility: string
  compatibleNumbers: LifePathNumber[]
  advice: string
}
