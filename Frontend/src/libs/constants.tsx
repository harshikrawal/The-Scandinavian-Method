import { CookieSetOptions } from "universal-cookie/cjs"

export const ENVIRONMENT = process.env.NEXT_PUBLIC_ENV ?? ""
export const SERVER = process.env.NEXT_PUBLIC_SERVER ?? ""
export const SITE_URL = process.env.NEXT_PUBLIC_URL ?? ""
export const STRIPE_KEY = process.env.NEXT_PUBLIC_STRIPE_KEY ?? ""
export const SLUG = "| The Scandinavian Method"

export const URL = {
  ADMIN: {
    BASE: "/admin",
    EXERCISES: {
      INFORMATION: "/admin/exercises/information",
      GENERAL: "/admin/exercises/general",
      POSTURAL: "/admin/exercises/postural"
    },
    LOGIN: "/admin/login",
    NUTRITION: {
      EXAMPLES: "/admin/nutrition/examples",
      INFORMATION: "/admin/nutrition/information"
    },
    STATISTICS: "/admin/statistics",
    STRESS: "/admin/stress",
    QUESTIONNAIRE: "/admin/Questionnaire"
  },
  DASHBOARD: {
    BASE: "/dashboard",
    EXERCISES: {
      GENERAL: "/dashboard/exercises/general",
      POSTURAL: "/dashboard/exercises/postural",
      INFORMATION: "/dashboard/exercises/Information",
      GENERAL_AND_POSTURAL: "/dashboard/exercises/dayexerciselist"
    },
    NUTRITION: {
      EXAMPLES: "/dashboard/nutrition/examples",
      INFORMATION: "/dashboard/nutrition/information"
    },
    PROFILE: "/dashboard/profile",
    STRESS: "/dashboard/stress"
  },
  EMAIL: {
    CONFIRMATION: "/email/confirmation",
    VERIFICATION: "/email/verification",
    LOGIN_VERIFICATION: "/email/login"
  },
  HOME_AFTER_LOGIN: "/home",
  HOME: "/",
  LOGIN: "/login",
  LOGOUT: "/logout",
  MAINTENANCE: "/maintenance",
  ONBOARDING: {
    BASE: "/onboarding",
    BODY: "/onboarding/body",
    MIND: "/onboarding/mind",
    EXERCISE: "/onboarding/exercise",
    NUTRITION: "/onboarding/nutrition",
    VALIDATION: "/onboarding/validation",
    THANKYOU: "/onboarding/thankYou"
  },
  ASSESSMENT: {
    BASE: "/assessment"
  },
  PAYMENT: "/payment",
  REPORT: "/report",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
  SERVER: "/server"
}

export const REQ = {
  ADMIN: {
    RESEND_ADMIN_LOGIN: SERVER + "/auth/resendAdminLogin",
    CREATE_QUESTIONNAIRE: SERVER + "/questionnaire/createQuestionnaire",
    LIST_ALL_QUESTIONNAIRE: SERVER + "/questionnaire/listAllQuestionnaires",
    LIST_QUESTIONNAIRE:
      SERVER +
      "/questionnaire/listQuestionnaire?pageNo=:pageNo&perPage=:perPage",
    SEARCH_QUESTIONNAIRE:
      SERVER +
      "/questionnaire/searchQuestionnaires?pageNo=:pageNo&perPage=:perPage&categoryType=:categoryType&searchString=:searchString",
    DELETE_QUESTIONNAIRE: SERVER + "/questionnaire/deleteQuestionnaire/:id",
    LIST_EXERCISES: SERVER + "/exercise/listExercises",
    EXERCISES_BY_TITLE: SERVER + "/exercise/retrieveExerciseByTitle/:text"
  },
  ADMIN_LOGIN: SERVER + "/auth/adminLogin",
  CALL: SERVER + "/call",
  CHECK_AUTHENTICATION:
    SERVER + "/auth/checkAuthentication/:email/:loginSecure",
  DASHBOARD: {
    STATUS: SERVER + "/stats",
    REVENUE:
      SERVER + "/stats/getRevenueInfo?startTime=:startTime&endTime=:endTime",
    USER: SERVER + "/user/:id"
  },
  EXERCISE: {
    LIST_EXERCISE:
      SERVER +
      "/exercise/searchExerciseList?pageNo=:pageNo&perPage=:perPage&tagId=:tagId&searchString=:searchString&exerciseType=:exerciseType&sortField=:sortField&sortOrder=:sortOrder",
    LIST_EXERCISE_TAGS: SERVER + "/exercise/listExercises",
    ADD_TAG: SERVER + "/exercise/tag/:id",
    DELETE_TAG: SERVER + "/exercise/tag/:id/details/:tagId",
    ADD_TAG_INFO: SERVER + "/exercise/exerciseList",
    DELETE_TAG_INFO: SERVER + "/exercise/exerciseList/:id",
    UPDATE_TAG_INFO: SERVER + "/exercise/exerciseList/:id",
    GET_EXERCISE_LIST_BY_TAG_ID:
      SERVER + "/exercise/exerciseListByTagId/:tagId",
    GET_EXERCISE_DAYS:
      SERVER + "/exercise/getExerciseListDays/:exerciseParentId",
    USER_EXERCISE_PROGRAM: SERVER + "/program",
    USER_EXERCISE_PROGRAM_POSTURAL: SERVER + "/program/postural",
    USER_EXERCISE_PROGRAM_GENERAL: SERVER + "/program/general",
    USER_EXERCISE_PROGRAM_GENERAL_POSTURAL: SERVER + "/program/dayexerciselist",
    USER_EXERCISE_MARK_AS_DONE: SERVER + "/program/:id/status/:templateId"
  },
  LOGIN: SERVER + "/auth/login",
  FORGOT_PASSWORD: SERVER + "/auth/forgot-password",
  RESET_PASSWORD: SERVER + "/auth/reset-password/:token",
  NUTRITION: {
    LIST_NUTRITION: SERVER + "/nutritionExample",
    ADD_CATEGORY: SERVER + "/nutritionExample",
    UPDATE_CATEGORY: SERVER + "/nutritionExample/:id",
    DELETE_CATEGORY: SERVER + "/nutritionExample/:id",
    ADD_MEAL: SERVER + "/nutritionExample/:id/meal",
    UPDATE_MEAL: SERVER + "/nutritionExample/:id/meal/:mealId",
    DELETE_MEAL: SERVER + "/nutritionExample/:id/meal/:mealId"
  },
  NUTRITION_EXAMPLE: {
    LIST_NUTRITION_EXAMPLE: SERVER + "/nutritionExample",
    LIST_NUTRITION_EXAMPLE_DIET_TYPE: SERVER + "/nutritionExample",
    DELETE_NUTRITION_EXAMPLE: SERVER + "/nutritionExample/:id",
    ADD_MEAL: SERVER + "/nutritionExample/:id/meal",
    UPDATE_MEAL: SERVER + "/nutritionExample/:id/meal/:mealId",
    SEARCH_MEAL:
      SERVER +
      "/nutritionExample/searchMeals/all?pageNo=:pageNo&perPage=:perPage&categoryId=:categoryId&searchString=:searchString&sortField=:sortField&sortOrder=:sortOrder",
    SEARCH_MEAL_DIET_TYPE:
      SERVER +
      "/nutritionExample/searchMeals/all?categoryId=&searchString=&pageNo=&perPage=100&sortOrder=asc|desc&sortField&dietType"
  },
  NUTRITION_INFORMATION: {
    LIST_NUTRITION_INFORMATION:
      SERVER + "/nutritionInformation/retrieveNutritionInformation",
    ADD_NUTRITION_INFORMATION:
      SERVER + "/nutritionInformation/createNutritionInformation",
    UPDATE_NUTRITION_INFORMATION:
      SERVER + "/nutritionInformation/updateNutritionInformation/:id",
    DELETE_NUTRITION_INFORMATION:
      SERVER + "/nutritionInformation/deleteNutritionInformation/:id"
  },
  EXERCISE_INFORMATION: {
    LIST_EXERCISE_INFORMATION:
      SERVER + "/exerciseInformation/retrieveExerciseInformation",
    ADD_EXERCISE_INFORMATION:
      SERVER + "/exerciseInformation/createExerciseInformation",
    UPDATE_EXERCISE_INFORMATION:
      SERVER + "/exerciseInformation/updateExerciseInformation/:id",
    DELETE_EXERCISE_INFORMATION:
      SERVER + "/exerciseInformation/deleteExerciseInformation/:id"
  },
  PATIENT: {
    REGISTER: SERVER + "/auth/register"
  },
  PAYMENT: {
    PRODUCT_PLANS: SERVER + "/financial",
    CHECKOUT: SERVER + "/financial/checkout",
    REPORT_BLOCK: SERVER + "/questionnaire/generateReportBlock"
  },
  STRESS: {
    LIST_STRESS_CATEGORIES: SERVER + "/stressManagement",
    UPDATE_STRESS_CATEGORIES: SERVER + "/stressManagement/:id",
    LIST_STRESS:
      SERVER +
      "/stressManagement/search/all?pageNo=:pageNo&perPage=:perPage&categoryId=:categoryId&searchString=:searchString&sortField=:sortField&sortOrder=:sortOrder",
    ADD_STRESS: SERVER + "/stressManagement/:id/detail",
    UPDATE_STRESS: SERVER + "/stressManagement/:id/detail/:detailId"
  },
  QUESTIONNAIRE: {
    RETRIEVE_FIRST_QUESTION: SERVER + "/questionnaire/retrieveFirstQuestion",
    ANSWER: SERVER + "/questionnaire/answer/:questionId",
    SPECIFIC_DAYS_ANSWER: SERVER + "/questionnaire/answer",
    RETRIEVE_QUESTION: SERVER + "/questionnaire/retrieveQuestionnaire/:id",
    UPDATE_QUESTION: SERVER + "/questionnaire/updateQuestionnaire/:id"
  }
}

export const SOCIAL = {
  FACEBOOK: "",
  LINKEDIN: "",
  TWITTER: ""
}

export const DATE = {
  DATETIME: "MMM D YYYY, HH:mm",
  SHORT: "MMM D, YYYY",
  EXERCISE: "dddd, MMM Do, YYYY"
}

export const COOKIE: CookieSetOptions = {
  path: "/",
  sameSite: "none",
  secure: true
}
