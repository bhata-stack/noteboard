import { Dropdown } from "react-bootstrap";

function Settings() {
    return (
        <Dropdown id="settings-dropdown">
            <Dropdown.Toggle variant="outline-primary">
                <i className="bi bi-gear ms-0 me-1"></i>
                Settings
            </Dropdown.Toggle>
            <Dropdown.Menu>
                <Dropdown.Item href="#">Save Tasks</Dropdown.Item>
                <Dropdown.Item href="#">Load Tasks</Dropdown.Item>
                <Dropdown.Item href="#">Adjust Other Setting</Dropdown.Item>
            </Dropdown.Menu>
        </Dropdown>
    )
}

export default Settings;