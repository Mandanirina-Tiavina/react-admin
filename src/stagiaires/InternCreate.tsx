import { BooleanInput, email, ReferenceInput, SelectInput, SimpleForm, TextInput, useCreate } from "react-admin";
import { SalaryInput } from "./SalaryInput";
import { useNavigate } from "react-router";
import { Intern } from "./types/InternType";

export const InternCreate = () => {
    const [create] = useCreate();
    const navigate = useNavigate();
    const handleSubmit = (data: Partial<Intern>) => {
        create("interns", {
            data: {
                ...data,
                salaire: data.remunere ? data.salaire : 0
            }
        }, { onSuccess: () => { navigate("/interns") } })
    }

    return (
        <SimpleForm onSubmit={handleSubmit}>
            <TextInput source="prenom" required />
            <TextInput source="nom" required />
            <TextInput source="email" required validate={email()} />
            <SelectInput source="departement" required
                choices={[
                    { id: "Informatique", name: "Informatique" },
                    { id: "Marketing", name: "Marketing" },
                    { id: "RH", name: "RH" },
                    { id: "Finance", name: "Finance" }
                ]} />
            <BooleanInput source="remunere" />
            <SalaryInput />
            <BooleanInput source="actif" />
            <ReferenceInput source="employeeId" reference="employees" >
                <SelectInput optionText={record => `${record.prenom} ${record.nom}`} label="Encadrant" required />
            </ReferenceInput>
        </SimpleForm>
    )
}
