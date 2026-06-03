import { useMemo, useState } from 'react';
import { BooleanField, CreateButton, Datagrid, DeleteButton, EditButton, EmailField, FunctionField, ListContextProvider, NumberField, ReferenceField, TextField, useGetList, useList } from 'react-admin';
import { QuickInternCreate } from './QuickInternCreate';

export const InternList = () => {
    const [departement, setDepartement] = useState('');
    const [remunere, setRemunere] = useState('');

    const filter = useMemo(() => ({
        ...(departement ? { departement } : {}),
        ...(remunere !== '' ? { remunere: remunere === 'true' } : {}),
    }), [departement, remunere]);

    const { data, isPending } = useGetList("interns", { filter })
    const listContext = useList({ data, isPending })

    if (!data && isPending) return <p>Chargement...</p>
    return (
        <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: 20, padding: 16, alignItems: 'center' }}>

                    <select value={departement} onChange={e => setDepartement(e.target.value)} style={{ border: 0, padding: 10 }}>
                        <option value="">Tous les départements</option>
                        <option value="Informatique">Informatique</option>
                        <option value="Marketing">Marketing</option>
                        <option value="RH">RH</option>
                        <option value="Finance">Finance</option>
                    </select>
                    <select value={remunere} onChange={e => setRemunere(e.target.value)} style={{ border: 0, padding: 10 }}>
                        <option value="">Tous</option>
                        <option value="true">Rémunéré</option>
                        <option value="false">Non rémunéré</option>
                    </select>
                </div>
                <div style={{display: 'flex', gap: 10}}>
                    <CreateButton />
                    <QuickInternCreate />
                </div>
            </div>

            <ListContextProvider value={listContext}>
                <Datagrid rowClick="show">
                    <TextField source="prenom" />
                    <TextField source="nom" />
                    <EmailField source="email" />
                    <TextField source="departement" />
                    <BooleanField source="remunere" />
                    <NumberField source="salaire" options={{ style: "currency", currency: "EUR" }} />
                    <BooleanField source="actif" />
                    <ReferenceField source="employeeId" reference="employees">
                        <FunctionField render={record => `${record.prenom} ${record.nom}`} label="Encadreur" />
                    </ReferenceField>
                    <EditButton />
                    <DeleteButton />
                </Datagrid>
            </ListContextProvider>
        </>
    )
};