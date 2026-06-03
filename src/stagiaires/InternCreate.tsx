import { useEffect, useMemo } from 'react';
import { BooleanInput, email, ReferenceInput, SelectInput, SimpleForm, TextInput, useCreate, useGetList } from "react-admin";
import { useFormContext } from 'react-hook-form';
import { SalaryInput } from "./SalaryInput";
import { useNavigate } from "react-router";
import { Intern } from "./types/InternType";

const EmployeeDepartmentAutoFill = () => {
    const { setValue, watch } = useFormContext();
    const employeeId = watch('employeeId');
    const departement = watch('departement');
    const { data: employees } = useGetList("employees", { filter: { actif: true } });
    const employeeMap = useMemo(
        () => new Map(employees?.map(e => [e.id, e.departement]) ?? []),
        [employees]
    );
    useEffect(() => {
        if (employeeId && employeeMap.has(employeeId)) {
            setValue('departement', employeeMap.get(employeeId));
        }
    }, [employeeId, employeeMap, setValue]);
    useEffect(() => {
        if (departement && employeeId && employeeMap.get(employeeId) !== departement) {
            setValue('employeeId', undefined);
        }
    }, [departement]);
    return null;
};

const EmployeeFilteredReferenceInput = () => {
    const { watch } = useFormContext();
    const departement = watch('departement');
    const filter = useMemo(() => ({
        actif: true,
        ...(departement ? { departement } : {}),
    }), [departement]);
    return (
        <ReferenceInput source="employeeId" reference="employees" filter={filter}>
            <SelectInput optionText={record => `${record.prenom} ${record.nom}`} label="Encadrant" required />
        </ReferenceInput>
    );
};

export const InternCreate = () => {
    const [create] = useCreate();
    const navigate = useNavigate();
    const handleSubmit = (data: Partial<Intern>) => {
        create("interns", {
            data: {
                ...data,
                salaire: data.remunere ? data.salaire : 0
            }
        }, { onSuccess: () => { navigate("/interns") } })
    }

    return (
        <SimpleForm onSubmit={handleSubmit}>
            <EmployeeDepartmentAutoFill />
            <TextInput source="prenom" required />
            <TextInput source="nom" required />
            <TextInput source="email" required validate={email()} />
            <SelectInput source="departement" required
                choices={[
                    { id: "Informatique", name: "Informatique" },
                    { id: "Marketing", name: "Marketing" },
                    { id: "RH", name: "RH" },
                    { id: "Finance", name: "Finance" }
                ]} />
            <BooleanInput source="remunere" />
            <SalaryInput />
            <BooleanInput source="actif" />
            <EmployeeFilteredReferenceInput />
        </SimpleForm>
    )
}
