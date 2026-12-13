import { Ingredient, Product } from '@prisma/client'
import { axiosInstance } from './instance'
import { ApiRoutes } from './constants'

export const getAll = async () => {
    return (await axiosInstance.get<Ingredient[]>(ApiRoutes.INGREDIENT)).data
}
