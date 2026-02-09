const { getDeparment, addEmployee, getAllEmployees, getEmployeeById, getEmployeeByName,getEmployeeBySalary, updateEmployee, deleteEmployee } = require( '../services/empservices.js')

async function addEmp(name,dob,gender,phoneNum, deptId, salary){
    const data = await   addEmployee(name,dob,gender,phoneNum, deptId, salary);
    return (data);
}

async function getDept() {
    const data = await getDeparment();
    return data;
}

async function getAllEmp (){
    const data = await getAllEmployees();
    return (data);
}

async function getEmpById (id){
    const data = await getEmployeeById(id);
    return (data);
}
async function getEmpByName(name){
    const data = await getEmployeeByName(name);
    return (data);
}
async function getEmpBySal(salary){
    const data = await getEmployeeBySalary(salary);
    return (data);
}
async function updateEmp( updateParam, updatedVal, id){
    const data = await updateEmployee(updateParam, updatedVal, id);
    return(data);
}

async function deleteEmp(id){
    const data = await deleteEmployee(id);
    return (data);

}

module.exports = { getDept, addEmp, getAllEmp, getEmpById, getEmpByName, getEmpBySal, updateEmp, deleteEmp }