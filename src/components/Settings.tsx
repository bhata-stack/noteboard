import { Dropdown } from "react-bootstrap";

interface SettingsProps {
    settings: {
        viewComplete: boolean;
    };
    changeSettings: {
        toggleViewComplete: () => void;
        saveTasks: () => void;
    };
};

function Settings({settings, changeSettings}: SettingsProps) {
    const {viewComplete} = settings;
    const {toggleViewComplete, saveTasks} = changeSettings;

    return (
      <Dropdown id="settings-dropdown">
        <Dropdown.Toggle variant="outline-primary">
          <i className="bi bi-gear ms-0 me-1"></i>
          Settings
        </Dropdown.Toggle>
        <Dropdown.Menu>
          <Dropdown.Item href="#">
            Upload Tasks File
          </Dropdown.Item>
          <Dropdown.Item onClick={saveTasks}>Save Tasks</Dropdown.Item>
          <Dropdown.Item href="#">Download Tasks</Dropdown.Item>
          <Dropdown.Item onClick={toggleViewComplete}>
            {viewComplete ? <>Hide Completed Tasks</> : <>Show Completed Tasks</>}
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    );
}

export default Settings;