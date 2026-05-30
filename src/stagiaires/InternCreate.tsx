import { BooleanInput, Create, email, ReferenceInput, SelectInput, SimpleForm, TextInput } from "react-admin";
import { SalaryInput } from "./SalaryInput";

export const InternCreate = () => (
    <Create redirect="list">
        <SimpleForm>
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
            <BooleanInput source="actif" required/>
            <ReferenceInput source="employeeId" reference="employees" >
                <SelectInput optionText={record => `${record.prenom} ${record.nom}`} label="Encadrant" required/>
            </ReferenceInput>
        </SimpleForm>
    </Create>
)
