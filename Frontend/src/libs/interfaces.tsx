/* eslint-disable @typescript-eslint/no-explicit-any */
import { ProfileTabType } from "@/libs/enums"

export interface BooleanInterface {
  title: string
  selected: boolean
}

export interface ChapterInterface {
  title: string
  icon: JSX.Element
}

export interface ExerciseDayInterface {
  day: number
  description: string
  planned: boolean
}

export interface ExerciseTemplateMainInterface {
  _id: string
  userId: string
  __v: number
  createdAt: string
  templates: ExerciseTemplateInterface[]
}

export interface ExerciseTemplateInterface {
  dayCount: number
  dayDone: boolean
  restDay: boolean
  week: number
  _id: string
  weekCompleted: boolean
  Exercises: Exercise2Interface[]
}

export interface Exercise2Interface {
  day: string
  dayCompleted: boolean
  exercise: ExerciseDetailsInterface[]
  weekId?: string
  exerciseType?: string
}

export interface ExerciseDetailsInterface {
  _id: string
  title: string
  video: string
  description: string
  tag: string[]
  tagId: string[]
  exerciseParentId: string
  exerciseParentName: string
  createdAt: string
  updatedAt: string
  __v: number
  isComplete: boolean
  day?: string[]
}

export interface ExerciseExerciseInterface extends TitleInterface {
  days: ExerciseDayInterface[]
}

export interface ExerciseTagInterface extends TitleInterface {
  days: ExerciseTagDayInterface[]
}

export interface ExerciseTagDayInterface {
  day: number
  name: string
  description: string
  video: string
}

export interface LinkInterface {
  title: string
  link: string
  icon?: JSX.Element
  new?: number
}

export interface LinkNavInterface {
  icon: JSX.Element
  title: string
  link: string
  dropdown?: LinkInterface[]
}

export interface NutritionCategoryInterface {
  _id: string
  categoryName: string
  meals: NutritionMealInterface[]
  __v: number
}

export interface NutritionMealInterface {
  meal: number
  title: string
  ingredients: string
  recipe: string
  nutrition: string
  image?: any
  _id: string
}

export interface StatusDataInterface {
  totalUserCount: number
  totalPaidUserCount: any
  [key: string]: any
}

export interface OptionInterface {
  label: string
  value: string
}

export interface ProfileTabInterface {
  title: string
  type: ProfileTabType
}

export interface PropsInterface {
  admin: boolean
  authenticated: boolean
  path: string
  user: UserInterface
}

export interface RecipeInterface {
  title: string
  image: string
  description: string
  ingredients: string
  instructions: string
  recipe: string
  categoryName?: string
}

export interface SelectInterface {
  name: string
  options: SelectOptionInterface[]
  title?: string
  onChangeHandler?: (e: string) => void
}

export interface SelectOptionInterface {
  title: string
  value: string | number
}

export interface SlideInterface {
  index: number
  section: string
  subquestion?: string
  subtext?: string
  question: string
  options: OptionInterface[]
  explaination?: JSX.Element
  skip?: number
}

export interface StressCategoryInterface {
  _id?: string
  categoryName: string
  [key: string]: any
  video: string
}

export interface TitleInterface {
  _id?: string
  title: string
  text: string
  icon?: JSX.Element
}

export interface UserInterface {
  __v?: number
  _id?: string
  id?: string
  age?: number
  createdAt?: string
  email?: string
  firstName?: string
  isPaid?: boolean
  isVerified?: boolean
  lastName?: string
  password?: string
  questionnaireAnswers?: any
  reportBlock?: any
  role?: string
  roles?: string[]
  updatedAt: string
  google?: string[]
  facebook?: string[]
  accessToken?: string
  refreshToken?: string
  bmiData?: {
    unit: string
    height: string
    weight: string
    BMI: number
    category: string
  }
  exerciseStartDate?: string
}
export interface ConditionInterface {
  id: number
  action: string
  exercise: string
  exerciseCount: string | number
  exerciseList: string[]
  exerciseTag: string
  exerciseListText: string[]
  exerciseType: string
  isReportBlock: boolean
  isExercise: boolean
  nextQuestionText: string
  nextQuestion: string
  reportBlock: string
  selectedOption: string
}

export interface QuestionListInterface {
  [key: string]: any
  title: string
}

export interface QuestionInterface {
  _id: string
  sectionName: string
  questionType: string
  title: string
  description: string
  options: string[]
  queryBlock: ConditionInterface[]
  imageUrl: string
  previousQuestion: string
  createdAt: string
  updatedAt: string
  __v: number
}

export interface ExerciseTagsInterface {
  _id: string
  title: string
  tags: TagInterface[]
  createdAt: string
  updatedAt: string
  __v: number
}

export interface TagInterface {
  title: string
  _id: string
}

export interface ExerciseListInterface {
  _id: string
  title: string
  description: string
  day: string[]
  tag?: TagInterface[] | string[]
  video: string
  tagId: string
  exerciseParentId: string
  exerciseParentName: string
  createdAt: string
  updatedAt: string
  __v: number
}

export interface ArticleInterface {
  day: number
  description: string
  _id?: string
  title?: string
  video?: any
}

export interface ReportInterface {
  [x: string]: any
  Body: ReportObjInterface[]
  Exercise: ReportObjInterface[]
  Mind: ReportObjInterface[]
  Nutrition: ReportObjInterface[]
}
export interface ReportObjInterface {
  title: string
  text: string
}

export interface PriceInterface {
  id: string
  object: string
  active: boolean
  billing_scheme: string
  created: number
  currency: string
  custom_unit_amount?: any
  livemode: boolean
  lookup_key?: any
  metadata: Metadata
  nickname?: any
  product: string
  recurring?: any
  tax_behavior: string
  tiers_mode?: any
  transform_quantity?: any
  type: string
  unit_amount: number
  unit_amount_decimal: string
}

export interface Metadata {
  [key: string]: any
}

export interface UserStressManagementInterface {
  categoryId: string
  categoryName: string
  description: string
  video?: string
  image?: string
  title: string
}

export interface IntentInterface {
  id: string
  object: string
  application?: any
  cancellation_reason?: any
  client_secret: string
  created: number
  customer: string
  description?: any
  flow_directions?: any
  last_setup_error?: any
  latest_attempt?: any
  livemode: boolean
  mandate?: any
  metadata: MetadataInterface
  next_action?: any
  on_behalf_of?: any
  payment_method?: any
  payment_method_options: PaymentMethodOptionsInterface
  payment_method_types: string[]
  single_use_mandate?: any
  status: string
  usage: string
}

interface PaymentMethodOptionsInterface {
  card: CardInterface
}

interface CardInterface {
  mandate_options?: any
  network?: any
  request_three_d_secure: string
}

interface MetadataInterface {
  action: string
  gateway: string
  price: string
  product: string
  userId: string
}
