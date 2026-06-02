import CrudPage from '../components/CrudPage';
export default () => <CrudPage title="Categories" endpoint="categories" fields={[{name:'name',label:'Name'},{name:'description',label:'Description'}]} />;
