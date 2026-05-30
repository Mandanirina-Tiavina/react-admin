import { Edit, SimpleForm, TextInput, SelectInput, NumberInput, BooleanInput } from "react-admin";
import { EmployeeTitle } from "./EmployeeTitle";

export const EmployeeEdit = () => (
    <Edit title={<EmployeeTitle/>}>
        <SimpleForm>
            <TextInput source="prenom" required />
            <TextInput source="nom" required />
            <TextInput source="email" required />
            <SelectInput source="departement" required
                choices={[
                    { id: "Informatique", name: "Informatique" },
                    { id: "Marketing", name: "Marketing" },
                    { id: "RH", name: "RH" },
                    { id: "Finance", name: "Finance" }
                ]} />
            <NumberInput source="salaire" required min={1500} />
            <BooleanInput source="actif"  />
        </SimpleForm>
    </Edit>
)