import { BooleanInput, Edit, ReferenceInput, SelectInput, SimpleForm, TextInput } from 'react-admin';
import { SalaryInput } from "./SalaryInput";
import { InternTitle } from './InternTitle';

export const InternEdit = () => (
    <Edit title={<InternTitle/>} redirect="list">
        <SimpleForm>
            <TextInput source="prenom" required/>
            <TextInput source="nom" required/>
            <TextInput source="email" />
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
    </Edit>
);