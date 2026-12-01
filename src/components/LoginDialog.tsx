import { type FormEvent,useState } from "react"
import Alert from "react-bootstrap/Alert"
import Button from "react-bootstrap/Button"
import Form from "react-bootstrap/Form"
import Modal from "react-bootstrap/Modal"

import { useLogin } from "../context/useLogin"

type Props = {
  show: boolean
  onHide: () => void
  onRegister: () => void
}

function LoginDialog({ show, onHide, onRegister }: Props) {
  const { login } = useLogin()
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)

  const reset = () => {
    setName("")
    setPassword("")
    setError(null)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    try {
      await login(name, password)
      onHide()
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    }
  }

  return (
    <Modal show={show} onHide={onHide} onExited={reset} centered>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>Login</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              autoFocus
              required
              autoComplete="username"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Password</Form.Label>
            <Form.Control
              required
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer className="justify-content-between">
          <Button variant="link" className="px-0" onClick={onRegister}>
            Register instead
          </Button>
          <Button type="submit">Login</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}

export default LoginDialog
