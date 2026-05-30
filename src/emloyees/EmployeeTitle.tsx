import { useRecordContext } from "react-admin";

export const EmployeeTitle = () => {
    const record = useRecordContext()
    if (!record) {
        return null
    } else {
        return (
            <span>
                Modifier : {record.prenom} {record.nom}
            </span>
        )
    }
};
