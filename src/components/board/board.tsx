import type { Question } from "../question/question"
import { create_test_question } from '../question/question';

export type MediaTypeLimited = String | File

/// Number in Questions is the value of the question which also influence order
interface Category {
    CategoryName: MediaTypeLimited
    Questions: Map<Number, Question>
}

/// Number in Categrories is the index of the category which also influence 
// order from left to right
export interface Board {
    Categories: Map<Number, Category>
}


export const create_test_board = (): Board => {
    const create_test_category = (): Category => ({
        CategoryName: "Test Category",
        Questions: new Map<Number, Question>([
            [100, create_test_question()],
            [200, create_test_question()],
            [300, create_test_question()],
            [400, create_test_question()],
            [500, create_test_question()]
        ])
    })
    
    return ({
        Categories: new Map<Number, Category>(
            [
                [1,create_test_category()], 
                [2,create_test_category()], 
                [3,create_test_category()], 
                [4,create_test_category()], 
                [5,create_test_category()], 
            ]
        )
    })
}