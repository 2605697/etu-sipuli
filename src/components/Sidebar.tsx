import "./sidebar.css"

import { useRef, useState } from "react"
import Button from "react-bootstrap/Button"
import Collapse from "react-bootstrap/Collapse"
import Offcanvas from "react-bootstrap/Offcanvas"
import Table from "react-bootstrap/Table"

import { usePlaces } from "../context/usePlaces"
import LoginButton from "./LoginButton"

function Sidebar() {
  const { places, selectedPlace, selectPlaceFromList } = usePlaces()
  const [show, setShow] = useState(false)
  const sidebarRef = useRef<HTMLDivElement>(null)

  const onEnterSidebar = () => {
    if (!selectedPlace) return
    // make sure the selected place is always visible when opening sidebar
    sidebarRef.current?.querySelector(`[data-place-id="${selectedPlace.ID}"]`)?.scrollIntoView({ block: "center" })
  }

  return (
    <>
      <div className="position-absolute top-0 end-0 p-3 d-flex align-items-center gap-2" style={{ zIndex: 1000 }}>
        <LoginButton />
        <Button
          variant="light"
          className="p-2 lh-1 fs-5"
          onClick={() => setShow(true)}
        >
          <i className="bi bi-list" />
        </Button>
      </div>

      <Offcanvas show={show} onHide={() => setShow(false)} onEnter={onEnterSidebar} placement="end">
        <Offcanvas.Header className="p-3">
          <Offcanvas.Title>Places</Offcanvas.Title>
          <Button
            variant="light"
            className="p-2 lh-1 fs-4 ms-auto"
            onClick={() => setShow(false)}
          >
            <i className="bi bi-x-lg" />
          </Button>
        </Offcanvas.Header>
        <Offcanvas.Body ref={sidebarRef} className="pt-0 overflow-auto">
          <Table striped hover className="mb-0 user-select-none">
            <thead className="sticky-top"><tr><th>Name</th></tr></thead>
            <tbody>
              {places.map(p => {
                const open = selectedPlace?.ID == p.ID
                return (
                  <tr
                    key={p.ID}
                    data-place-id={p.ID}
                    className={open ? "table-active" : undefined}
                    style={{ cursor: "pointer" }}
                    onClick={() => selectPlaceFromList(open ? null : p)}
                  >
                    <td className={open ? "bg-primary" : undefined}>
                      <div className={`d-flex justify-content-between align-items-center${open ? " text-white" : ""}`}>
                        {p.Name}
                        <i className={`bi bi-chevron-${open ? "up" : "down"}`} />
                      </div>
                      <Collapse in={open}>
                        <div>
                          <Table striped className="mb-0">
                            <tbody>
                              <tr><th>ID</th><td>{p.ID}</td></tr>
                              <tr><th>User ID</th><td>{p.UserID}</td></tr>
                              <tr><th>Latitude</th><td>{p.Latitude.toFixed(5)}</td></tr>
                              <tr><th>Longitude</th><td>{p.Longitude.toFixed(5)}</td></tr>
                            </tbody>
                          </Table>
                        </div>
                      </Collapse>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </Table>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  )
}

export default Sidebar
