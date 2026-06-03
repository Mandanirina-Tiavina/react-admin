import { Show, TabbedShowLayout, Tab, TextField, ReferenceField } from "react-admin";

export const InternShow = () => (
    <Show>
        <TabbedShowLayout>
            <Tab label="Intern Information">
                <TextField source="prenom" />
                <TextField source="nom" />
                <TextField source="Prenom" />
                <ReferenceField source="employeeId" reference="employees">
                    <TextField source="prenom" label="Encadreur" />
                </ReferenceField>
            </Tab>
        </TabbedShowLayout>
    </Show>
);