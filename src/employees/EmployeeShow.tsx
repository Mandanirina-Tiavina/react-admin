import { Show, Toolbar, ListButton, EditButton, EmailField, TextField, NumberField, BooleanField } from "react-admin";
import { Card, CardContent, Typography } from '@mui/material';
import { InternsByManager } from "./InternsByManager";
import { DepartmentStats } from "./DepartmentStats";

const EmployeeShowActions = () => (
    <Toolbar>
        <ListButton />
        <EditButton />
    </Toolbar>
)

export const EmppoyeeShow = () => (
    <Show actions={<EmployeeShowActions />}>
        <div style={{ display: 'flex', gap: 24, padding: 24 }}>
            <Card style={{ flex: 1 }}>
                <CardContent>
                    <Typography variant="h5">Informations de l'employé</Typography>
                    <p><strong>Prénom :</strong> <TextField source="prenom" /></p>
                    <p><strong>Nom :</strong> <TextField source="nom" /></p>
                    <p><strong>Email :</strong> <EmailField source="email" /></p>
                    <p><strong>Département :</strong> <TextField source="departement" /></p>
                    <p><strong>Salaire :</strong> <NumberField source="salaire" options={{ style: "currency", currency: "EUR" }} /></p>
                    <p><strong>Actif :</strong> <BooleanField source="actif" /></p>
                </CardContent>
            </Card>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}>
                <InternsByManager />
                <DepartmentStats />
            </div>
        </div>
    </Show>
)