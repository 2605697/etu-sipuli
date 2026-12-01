import { useState } from "react"
import Button from "react-bootstrap/Button"

import { useLogin } from "../context/useLogin"
import LoginDialog from "./LoginDialog"
import RegisterDialog from "./RegisterDialog"

function LoginButton() {
  const { user, logout } = useLogin()
  const [dialog, setDialog] = useState<"login" | "register" | null>(null)
  const close = () => setDialog(null)

  if (user) {
    return (
      <Button variant="light" onClick={logout} title={`Logged in as ${user.Name}`}>
        <i className="bi bi-box-arrow-right me-2" />
        Logout
      </Button>
    )
  }

  return (
    <>
      <Button onClick={() => setDialog("login")}>
        <i className="bi bi-person-fill me-2" />
        Login/Register
      </Button>
      <LoginDialog
        show={dialog === "login"}
        onHide={close}
        onRegister={() => setDialog("register")}
      />
      <RegisterDialog
        show={dialog === "register"}
        onHide={close}
        onLogin={() => setDialog("login")}
      />
    </>
  )
}

export default LoginButton
