import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import { generateQuestion } from "./questionGeneratorApi";

type LevelType = "beginner" | "intermediate" | "advanced";

interface IGenerateLevel1 {
  level: LevelType;
  title: string;
}

interface IGenerateLevel1State {
  GenerateLevelStateList: IGenerateLevel1[];
  error: string | null;
  loading:boolean
}

const initialState:IGenerateLevel1State ={
    GenerateLevelStateList:[],
    loading:false,
    error:null
}

export const createGenerateQuestion =createAsyncThunk(
    "interview/generateQuestion",
    async(generateQuestions:IGenerateLevel1,{rejectWithValue})=>{
        try {
            const res = await generateQuestion(generateQuestions)
            return res.data
        } catch (error:any) {
            return rejectWithValue(error.response?.data?.message)
        }
    }
)

const generateQuestionsState=createSlice({
    name:"generate-question",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(createGenerateQuestion.pending,(state)=>{
            state.loading = true
        })
        .addCase(createGenerateQuestion.fulfilled,(state,action)=>{
            state.loading = false;
            state.GenerateLevelStateList.push(action.payload)
        })
        .addCase(createGenerateQuestion.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload as string
        })
    }
})


export default generateQuestionsState.reducer