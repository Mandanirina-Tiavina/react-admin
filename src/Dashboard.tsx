import { Card, CardContent, Typography, Grid } from '@mui/material';
import { useGetList } from 'react-admin';

const StatCard = ({ title, value }: { title: string; value: number }) => (
    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
        <Card>
            <CardContent sx={{ textAlign: 'center', py: 3 }}>
                <Typography variant="h6" color="text.secondary">{title}</Typography>
                <Typography variant="h3" fontWeight="bold">{value}</Typography>
            </CardContent>
        </Card>
    </Grid>
);

export const Dashboard = () => {
    const { total: totalEmployees } = useGetList("employees", { pagination: { page: 1, perPage: 1 } });
    const { total: activeEmployees } = useGetList("employees", {
        pagination: { page: 1, perPage: 1 },
        filter: { actif: true },
    });
    const { total: totalInterns } = useGetList("interns", { pagination: { page: 1, perPage: 1 } });
    const { total: paidInterns } = useGetList("interns", {
        pagination: { page: 1, perPage: 1 },
        filter: { remunere: true },
    });

    return (
        <Grid container spacing={3} sx={{ p: 3, }}>
            <StatCard title="Total employés" value={totalEmployees || 0} />
            <StatCard title="Employés actifs" value={activeEmployees || 0} />
            <StatCard title="Total stagiaires" value={totalInterns || 0} />
            <StatCard title="Stagiaires rémunérés" value={paidInterns || 0} />
        </Grid>
    );
};
