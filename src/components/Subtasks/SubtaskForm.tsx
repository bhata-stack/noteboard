import { Subtask } from "../../features/Task";
import SubtaskEdit from "./SubtaskEdit";

interface SubtaskFormProps {
    onCancel: () => void;
    onSave: (subtask: Subtask) => void;
}

function SubtaskForm({onCancel, onSave}: SubtaskFormProps) {
    const emptySubtask = new Subtask({title: "", description: ""})
    return (
        <>
            <SubtaskEdit subtask={emptySubtask} onCancel={onCancel} onSave={onSave}></SubtaskEdit>
        </>
    )
}


export default SubtaskForm