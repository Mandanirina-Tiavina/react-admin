import { useGetList, useRecordContext } from 'react-admin';
import { Card, CardContent, Typography } from '@mui/material';

export const DepartmentStats = () => {
    const employee = useRecordContext();
    const departement = employee?.departement;
    const { data, isPending } = useGetList("employees", {
        filter: { departement, actif: true },
    }, {
        enabled: !!departement,
    });

    if (!employee) return null;
    if (!departement) return null;
    if (isPending) return <p>Chargement...</p>;

    const count = data ? data.length - (employee.actif ? 1 : 0) : 0;

    return (
        <Card>
            <CardContent>
                <Typography variant="h6">Département {departement}</Typography>
                <p><strong>Collègues actifs :</strong> {count}</p>
            </CardContent>
        </Card>
    );
};
