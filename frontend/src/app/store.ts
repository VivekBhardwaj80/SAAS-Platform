import { configureStore } from '@reduxjs/toolkit'
import generateQuestionReducer  from '../features/level1/QuestionGeneratorSlice'

export const store = configureStore({
    reducer:{
        questionLevel1:generateQuestionReducer
    }
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch