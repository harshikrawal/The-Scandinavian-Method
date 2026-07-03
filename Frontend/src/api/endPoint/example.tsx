/* eslint-disable @typescript-eslint/no-explicit-any */
import { callDelete, callGet, callPost, callPut } from "@/api/integration/calls"
import { REQ } from "@/libs/constants"

export const nutritionExample = async (token: string) => {
  return callGet(REQ.NUTRITION_EXAMPLE.LIST_NUTRITION_EXAMPLE, token)
}

export const nutritionExampleDietType = async (token: string) => {
  return callGet(REQ.NUTRITION_EXAMPLE.LIST_NUTRITION_EXAMPLE_DIET_TYPE, token)
}

export const searchMeals = async (
  pageNo: string,
  perPage: string,
  categoryId: string,
  searchString: string,
  sortField: string,
  sortOrder: string,
  token: string
) => {
  return callGet(
    REQ.NUTRITION_EXAMPLE.SEARCH_MEAL.replace(":pageNo", pageNo)
      .replace(":perPage", perPage)
      .replace(":categoryId", categoryId)
      .replace(":searchString", searchString)
      .replace(":sortField", sortField)
      .replace(":sortOrder", sortOrder),
    token
  )
}
export const searchMealsDietType = async (token: string) => {
  return callGet(REQ.NUTRITION_EXAMPLE.SEARCH_MEAL_DIET_TYPE, token)
}

export const addNutritionExample = async (info: any, token: string) => {
  return callPost(REQ.NUTRITION_EXAMPLE.LIST_NUTRITION_EXAMPLE, info, token)
}

export const deleteNutritionExample = async (id: string, token: string) => {
  return callDelete(REQ.NUTRITION_EXAMPLE.DELETE_NUTRITION_EXAMPLE.replace(":id", id), {}, token)
}

export const addMeal = async (id: string, data: any, token: string) => {
  return callPost(REQ.NUTRITION_EXAMPLE.ADD_MEAL.replace(":id", id), data, token)
}

export const updateMeal = async (id: string, mealId: string, data: any, token: string) => {
  return callPut(REQ.NUTRITION_EXAMPLE.UPDATE_MEAL.replace(":id", id).replace(":mealId", mealId), data, token)
}

export const deleteMeal = async (id: string, mealId: string, token: string) => {
  return callDelete(REQ.NUTRITION_EXAMPLE.UPDATE_MEAL.replace(":id", id).replace(":mealId", mealId), {}, token)
}
