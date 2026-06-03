import { Edit, SimpleForm, TextInput, SelectInput, NumberInput, BooleanInput, required, email } from "react-admin";
import { EmployeeTitle } from "./EmployeeTitle";

export const EmployeeEdit = () => (
    <Edit title={<EmployeeTitle/>} redirect="list">
        <SimpleForm>
            <TextInput source="prenom" required />
            <TextInput source="nom" required />
            <TextInput source="email" validate={(required(), email())}/>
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