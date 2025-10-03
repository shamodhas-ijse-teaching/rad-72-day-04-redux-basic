import { createReducer } from "@reduxjs/toolkit"
import { incriment, decriment, setValue } from "./../action/counterAction"

const initialState = {
  count: 0
}

export const counterReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(incriment, (state: any) => {
      state.count += 1
    })
    .addCase(decriment, (state: any) => {
      state.count -= 1
    })
    .addCase(setValue, (state: any, action: any) => {
      state.count = action.payload
    })
})
