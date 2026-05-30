import { NumberInput } from 'react-admin';
import { useFormContext, useWatch } from 'react-hook-form';
import { useEffect } from "react";

export const SalaryInput = () => {
    const remunere = useWatch({
        name: "remunere",
        defaultValue: false,
    });

    const { setValue } = useFormContext();

    useEffect(() => {
        if (!remunere) {
            setValue("salaire", 0);
        }
    }, [remunere, setValue]);

    return remunere ? (
        <NumberInput source="salaire" />
    ) : null;
};