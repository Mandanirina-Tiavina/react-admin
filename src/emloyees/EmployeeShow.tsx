import { Show, Toolbar, ListButton, EditButton, SimpleShowLayout, TextField, NumberField, BooleanField } from "react-admin";
const EmployeeShowActions = () =>(
    <Toolbar>
        <ListButton/>
        <EditButton/>
    </Toolbar>
)

export const EmppoyeeShow = () => (
    <Show actions={<EmployeeShowActions/>}>
        <SimpleShowLayout>
            <TextField source="prenom" label="Prenom" />
                        <TextField source="nom" label="Nom" />
                        <TextField source="email" />
                        <TextField source="departement" />
                        <NumberField
                            source="salaire"
                            options={{
                                style: "currency",
                                currency: "EUR"
                            }}
                        />
                        <BooleanField source="actif" />
        </SimpleShowLayout>
    </Show>
)