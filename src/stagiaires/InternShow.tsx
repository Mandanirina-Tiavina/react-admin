import { useParams } from 'react-router';
import { BooleanField, EmailField, FunctionField, NumberField, RecordContextProvider, ReferenceField, TextField, useGetOne } from 'react-admin';
import { Card, CardContent, Typography } from '@mui/material';
import { ManagerCard } from './ManagerCard';

export const InternShow = () => {
    const { id } = useParams();
    const { data, isPending, error } = useGetOne(
        "interns",
        { id },
        { enabled: !!id }
    );

    if (isPending) return <p>Chargement...</p>;
    if (error) return <p>Erreur : {error.message}</p>;
    if (!data) return null;

    return (
        <RecordContextProvider value={data}>
            <div style={{ display: 'flex', gap: 24, padding: 24 }}>
                <Card style={{ flex: 1 }}>
                    <CardContent>
                        <Typography variant="h5">Informations du stagiaire</Typography>
                        <p><strong>Prénom :</strong> <TextField source="prenom" /></p>
                        <p><strong>Nom :</strong> <TextField source="nom" /></p>
                        <p><strong>Email :</strong> <EmailField source="email" /></p>
                        <p><strong>Département :</strong> <TextField source="departement" /></p>
                        <p><strong>Salaire :</strong> <NumberField source="salaire" options={{ style: "currency", currency: "EUR" }} /></p>
                        <p><strong>Rémunéré :</strong> <BooleanField source="remunere" /></p>
                        <p><strong>Actif :</strong> <BooleanField source="actif" /></p>
                        <p>
                            <strong>Encadreur :</strong>{' '}
                            <ReferenceField source="employeeId" reference="employees" link="show">
                                <FunctionField render={record => `${record.prenom} ${record.nom}`} />
                            </ReferenceField>
                        </p>
                    </CardContent>
                </Card>
                <ManagerCard />
            </div>
        </RecordContextProvider>
    );
};
