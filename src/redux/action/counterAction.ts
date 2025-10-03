import { createAction } from "@reduxjs/toolkit"

export const incriment = createAction("counter/incriment")

export const decriment = createAction("counter/decriment")

export const setValue = createAction<number>("counter/setValue")
