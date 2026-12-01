import { type Context,createContext } from "react"

import type { ILoginContext } from "../types"

export const LoginContext: Context<ILoginContext | undefined> =
  createContext<ILoginContext | undefined>(undefined)
