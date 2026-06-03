import { useGetList, useRecordContext } from 'react-admin';
import { Card, CardContent, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export const InternsByManager = () => {
    const employee = useRecordContext();
    const { data, isPending } = useGetList("interns", {
        filter: { employeeId: employee?.id },
    }, {
        enabled: !!employee?.id,
    });

    if (!employee) return null;
    if (isPending) return <p>Chargement des stagiaires...</p>;

    return (
        <Card>
            <CardContent>
                <Typography variant="h6">Stagiaires encadrés ({data?.length ?? 0})</Typography>
                {data && data.length > 0 ? (
                    <ul>
                        {data.map(intern => (
                            <li key={intern.id}>
                                <Link to={`/interns/${intern.id}`}>
                                    {intern.prenom} {intern.nom}
                                </Link>
                                {' — '}{intern.departement}
                                {' — '}
                                {intern.remunere
                                    ? new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(intern.salaire ?? 0)
                                    : 'Non rémunéré'}
                                {' — '}{intern.actif ? 'Actif' : 'Inactif'}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>Aucun stagiaire encadré.</p>
                )}
            </CardContent>
        </Card>
    );
};
