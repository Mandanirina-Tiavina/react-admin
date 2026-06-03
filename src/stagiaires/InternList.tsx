import { BooleanField, Datagrid, DeleteButton, EditButton, EmailField, List, NumberField, ReferenceField, SearchInput, SelectInput, TextField } from 'react-admin';

const employeeFilter = [
    <SearchInput source="q" alwaysOn />,
    <SelectInput
        source="departement"
        alwaysOn
        choices={[
            { id: "Informatique", name: "Informatique" },
            { id: "Marketing", name: "Marketing" },
            { id: "RH", name: "RH" },
            { id: "Finance", name: "Finance" }

        ]} />
]

export const InternList = () => (
    <List filters={employeeFilter}>
        <Datagrid rowClick="show">
            <TextField source='prenom' />
            <TextField source='nom' />
            <EmailField source='email' />
            <TextField source='departement' />
            <BooleanField source="remunere"/>
            <NumberField source='salaire' options={{ style: "currency", currency: "EUR" }} />
            <BooleanField source='actif' />
            <ReferenceField source="employeeId" reference="employees">
                <TextField source="prenom" label="Encadreur" />
            </ReferenceField>
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);