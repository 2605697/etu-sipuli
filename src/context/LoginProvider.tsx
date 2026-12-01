import { type PropsWithChildren, useState } from "react"

import type { User } from "../types"
import { LoginContext } from "./LoginContext"

async function fetchLogin(name: string, password: string): Promise<User> {
  const res = await fetch(import.meta.env.VITE_SERVER_URL + "/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, password }),
  })
  // sometimes json is returned on error so let's return that
  const data = await res.json().catch(() => null)
  if (!res.ok)
    throw new Error(data?.message ?? `Login failed (${res.status})`)
  return data
}

// basically the same as previous function, could be made into one
async function fetchRegister(name: string, password: string): Promise<void> {
  const res = await fetch(import.meta.env.VITE_SERVER_URL + "/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, password }),
  })
  const data = await res.json().catch(() => null)
  if (!res.ok)
    throw new Error(data?.message ?? `Registration failed (${res.status})`)
}

export function LoginProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null)
  const login = async (name: string, password: string) =>
    setUser(await fetchLogin(name, password))
  const register = async (name: string, password: string) => {
    await fetchRegister(name, password)
    await login(name, password)
  }
  const logout = () => setUser(null)
  return (
    <LoginContext.Provider value={{ user, login, register, logout }}>
      {children}
    </LoginContext.Provider>
  )
}
