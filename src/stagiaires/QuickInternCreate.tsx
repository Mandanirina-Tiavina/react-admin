import { useState } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, TextField, Select, MenuItem, InputLabel, FormControl, DialogActions, Alert } from '@mui/material';
import { useCreate, useGetList } from 'react-admin';

export const QuickInternCreate = () => {
    const [open, setOpen] = useState(false);
    const [prenom, setPrenom] = useState('');
    const [nom, setNom] = useState('');
    const [employeeId, setEmployeeId] = useState('');
    const [error, setError] = useState('');

    const { data: employees } = useGetList("employees", { filter: { actif: true } });
    const [create, { isLoading }] = useCreate();

    const handleSubmit = () => {
        if (!prenom || !nom || !employeeId) {
            setError('Tous les champs sont obligatoires');
            return;
        }
        create("interns", {
            data: {
                prenom,
                nom,
                employeeId: Number(employeeId),
                email: '',
                departement: '',
                salaire: 0,
                actif: true,
                remunere: false,
            },
        }, {
            onSuccess: () => {
                setPrenom('');
                setNom('');
                setEmployeeId('');
                setError('');
                setOpen(false);
            },
            onError: (err: unknown) => {
                setError(err instanceof Error ? err.message : 'Erreur lors de la création');
            },
        });
    };

    const handleClose = () => {
        setOpen(false);
        setError('');
    };

    return (
        <>
            <Button variant="contained" onClick={() => setOpen(true)}>
                Ajouter stagiaire rapide
            </Button>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Nouveau stagiaire</DialogTitle>
                <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 350, pt: 2 }}>
                    {error && <Alert severity="error">{error}</Alert>}
                    <TextField label="Prénom" value={prenom} onChange={e => setPrenom(e.target.value)} fullWidth />
                    <TextField label="Nom" value={nom} onChange={e => setNom(e.target.value)} fullWidth />
                    <FormControl fullWidth>
                        <InputLabel>Manager</InputLabel>
                        <Select value={employeeId} onChange={e => setEmployeeId(e.target.value)} label="Manager">
                            {employees?.map(emp => (
                                <MenuItem key={emp.id} value={emp.id}>{emp.prenom} {emp.nom}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Annuler</Button>
                    <Button variant="contained" onClick={handleSubmit} disabled={isLoading}>
                        {isLoading ? 'Création...' : 'Créer'}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};
