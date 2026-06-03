import { List, SearchInput, SelectInput, TextField, Datagrid, NumberField, BooleanField, DeleteButton, EditButton, EmailField } from "react-admin";
import { QuickStatusToggle } from "./QuickStatusToggle";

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

export const EmployeeList = () => (
    <List
        filters={employeeFilter}
        perPage={2}
    >
        <Datagrid  rowClick="show">
            <TextField source="prenom" />
            <TextField source="nom" />
            <EmailField source="email" />
            <TextField source="departement" />
            <NumberField
                source="salaire"
                options={{
                    style: "currency",
                    currency: "EUR"
                }}
            />
            <BooleanField source="actif" />
            <QuickStatusToggle />
            <EditButton />
            <DeleteButton />

        </Datagrid>
    </List>
);