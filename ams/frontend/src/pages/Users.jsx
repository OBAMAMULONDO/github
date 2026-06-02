import CrudPage from '../components/CrudPage';
export default () => <CrudPage title="Users" endpoint="users" fields={[
  {name:'full_name',label:'Full Name'},
  {name:'email',label:'Email'},
  {name:'role',label:'Role',type:'select',options:['super_admin','admin','inventory_manager','department_manager','employee','auditor']},
  {name:'status',label:'Status',type:'select',options:['active','disabled','pending']}
]} />;
