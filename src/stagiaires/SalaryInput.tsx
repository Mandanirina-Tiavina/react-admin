import { NumberInput } from 'react-admin';
import { useWatch } from 'react-hook-form';

export const SalaryInput = () => {
    const remunere = useWatch({ name: "remunere", defaultValue: false });

    return remunere ? (
        <NumberInput source="salaire" min={1000} />
    ) : null;
};