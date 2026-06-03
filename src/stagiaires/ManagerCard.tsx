import { useGetOne, useRecordContext } from 'react-admin';
import { Card, CardContent, Typography } from '@mui/material';

export const ManagerCard = () => {
    const intern = useRecordContext();
    const { data: manager, isPending, error } = useGetOne(
        "employees",
        { id: intern?.employeeId },
        { enabled: !!intern?.employeeId }
    );

    if (!intern?.employeeId) return null;
    if (isPending) return (
        <Card style={{ flex: 1 }}>
            <CardContent>
                <Typography variant="h5">Encadreur</Typography>
                <p>Chargement de l'encadreur...</p>
            </CardContent>
        </Card>
    );
    if (error) return (
        <Card style={{ flex: 1 }}>
            <CardContent>
                <Typography variant="h5">Encadreur</Typography>
                <p>Erreur : {error.message}</p>
            </CardContent>
        </Card>
    );
    if (!manager) return null;

    return (
        <Card style={{ flex: 1 }}>
            <CardContent>
                <Typography variant="h5">Encadreur</Typography>
                <p><strong>Nom complet :</strong> {manager.prenom} {manager.nom}</p>
                <p><strong>Département :</strong> {manager.departement}</p>
                <p><strong>Email :</strong> <a href={`mailto:${manager.email}`}>{manager.email}</a></p>
                <p><strong>Statut :</strong> {manager.actif ? 'Actif' : 'Inactif'}</p>
            </CardContent>
        </Card>
    );
};
