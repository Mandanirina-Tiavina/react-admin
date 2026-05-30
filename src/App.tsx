import { Admin , Resource, } from "react-admin";
import { Layout } from "./Layout";
import jsonServerProvider from "ra-data-json-server";
import { EmployeeList } from "./emloyees/EmployeeList";
import { EmployeeCreate } from "./emloyees/EmployeeCreate";
import { EmployeeEdit } from "./emloyees/EmployeeEdit";
import { EmppoyeeShow } from "./emloyees/EmployeeShow";

const dataProvider = jsonServerProvider("http://localhost:3002")

export const App = () =>
    <Admin layout={Layout} dataProvider={dataProvider}>
        <Resource name="employees" list= {EmployeeList} create={EmployeeCreate} edit={EmployeeEdit} show={EmppoyeeShow}/>
    </Admin>;
