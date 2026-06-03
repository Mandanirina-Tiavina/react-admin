import { Admin , Resource, } from "react-admin";
import { Layout } from "./Layout";
import jsonServerProvider from "ra-data-json-server";
import { EmployeeList } from "./employees/EmployeeList";
import { EmployeeCreate } from "./employees/EmployeeCreate";
import { EmployeeEdit } from "./employees/EmployeeEdit";
import { EmppoyeeShow } from "./employees/EmployeeShow";
import { InternCreate } from "./stagiaires/InternCreate";
import { InternList } from "./stagiaires/InternList";
import { InternEdit } from "./stagiaires/InternEdit";
import { InternShow } from "./stagiaires/InternShow";
import { Dashboard } from "./Dashboard";


const dataProvider = jsonServerProvider("http://localhost:3002")

export const App = () =>
    <Admin layout={Layout} dashboard={Dashboard} dataProvider={dataProvider}>
        <Resource name="employees" list= {EmployeeList} create={EmployeeCreate} edit={EmployeeEdit} show={EmppoyeeShow}/>
        <Resource name="interns" list={InternList} create={InternCreate} edit={InternEdit} show={InternShow}/>
    </Admin>;
