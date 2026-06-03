import { BooleanField, CreateButton, Datagrid, DeleteButton, EditButton, EmailField, FunctionField, List, NumberField, ReferenceField, SearchInput, SelectInput, TextField } from 'react-admin';
import { QuickInternCreate } from './QuickInternCreate';

const internFilter = [
    <SearchInput source="q" alwaysOn />,
    <SelectInput source="departement" alwaysOn choices={[
        { id: "Informatique", name: "Informatique" },
        { id: "Marketing", name: "Marketing" },
        { id: "RH", name: "RH" },
        { id: "Finance", name: "Finance" }
    ]} />,
    <SelectInput source="remunere" alwaysOn choices={[
        { id: "true", name: "Rémunéré" },
        { id: "false", name: "Non rémunéré" },
    ]} />,
];

const ListActions = () => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <QuickInternCreate />
        <CreateButton />
    </div>
);

export const InternList = () => (
    <List filters={internFilter} actions={<ListActions />}>
        <Datagrid rowClick="show">
            <TextField source="prenom" />
            <TextField source="nom" />
            <EmailField source="email" />
            <TextField source="departement" />
            <BooleanField source="remunere" />
            <NumberField source="salaire" options={{ style: "currency", currency: "EUR" }} />
            <BooleanField source="actif" />
            <ReferenceField source="employeeId" reference="employees">
                <FunctionField render={record => `${record.prenom} ${record.nom}`} label="Encadreur" />
            </ReferenceField>
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);
