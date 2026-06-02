import CrudPage from '../components/CrudPage';
export default () => <CrudPage title="Departments" endpoint="departments" fields={[{name:'name',label:'Name'},{name:'description',label:'Description'}]} />;
