import CrudPage from '../components/CrudPage';
export default () => <CrudPage title="Locations" endpoint="locations" fields={[{name:'name',label:'Name'},{name:'building',label:'Building'},{name:'floor',label:'Floor'},{name:'room',label:'Room'}]} />;
