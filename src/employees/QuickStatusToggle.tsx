import { Button } from '@mui/material';
import { useRecordContext, useUpdate } from 'react-admin';

export const QuickStatusToggle = () => {
    const record = useRecordContext();
    const [update, { isLoading }] = useUpdate();

    if (!record) return null;

    const handleToggle = (event: React.MouseEvent) => {
        event.stopPropagation();
        update("employees", {
            id: record.id,
            data: { ...record, actif: !record.actif },
            previousData: record,
        });
    };

    return (
        <Button
            variant="contained"
            size="small"
            onClick={handleToggle}
            disabled={isLoading}
            sx={{ backgroundColor: record.actif ? '#d32f2f' : '#2e7d32', '&:hover': { opacity: 0.9, backgroundColor: record.actif ? '#d32f2f' : '#2e7d32' } }}
        >
            {isLoading ? "..." : record.actif ? "Désactiver" : "Activer"}
        </Button>
    );
};
