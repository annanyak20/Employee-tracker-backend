const conn = require('../connection/db.config.js');

async function getDepartment(){
    try {
    return new Promise((resolve, reject) => {
        conn.query(`SELECT * FROM DEPARTMENTS;`, function (err, result) {
            if (err) throw (err);
            resolve(result)

        });
        
    } 
    )} catch (err) {
        return 'ERROR! An error ' 
    }
}
async function addEmployee(name,dob,gender,phoneNum, deptId, sal){
      
    try{
        if(sal<=0 ||phoneNum.length!=10|| name == null || deptId == null){
            throw new Error('There is a mistake in the values entered.Please check again.')
        }
      conn.query(`INSERT INTO EMPLOYEES (FULL_NAME,DATE_OF_BIRTH,GENDER,PHONE_NUMBER,DEPARTMENT_ID,SALARY) VALUES (?,?,?,?,?,?);`, [name,dob,gender,phoneNum , Number(deptId), Number(sal)]);
      return 'Inserted Employee Successfully!'
    }
    catch(err){
        return'ERROR! AN error occurred during insertion. PLease recheck the values entered.';
    }
}

async function getAllEmployees(){
    try{ 
        return new Promise((resolve, reject)=> {
        conn.query('SELECT E.*, D.NAME AS DEPARTMENT FROM EMPLOYEES E JOIN DEPARTMENTS D ON E.DEPARTMENT_ID = D.ID;', function (err,result){
            if (err) throw (err);
            resolve(result);
        });
    });
    }
    catch(err){
        return 'ERROR! No employees recorded yet.'
    }
}

async function getEmployeeById (id) {
    try{
        id = Number(id);
        return new Promise((resolve, reject)=>{
            conn.query(`SELECT * FROM EMPLOYEES WHERE ID = ?`,[ id ],(err,result)=>{
                if (err) throw (err);
                resolve(result);
            });
        });   
    }
    catch(err){
        return ' ERROR! Invalid employee ID or record with given ID does not exist.'
    }
}

async function getEmployeeByName(name){
    try{
        if( typeof(name) != 'string' ){ return 'ERROR! PLease enter a valid name.' };
        return new Promise((resolve, reject) =>{
            conn.query(`SELECT * FROM EMPLOYEES WHERE FULL_NAME LIKE ?;`,[`${name}%`], (err,result)=>{
                if (err) throw (err);
                resolve(result);
            });
        });
    }
    catch(err){
        return 'ERROR! No employees found or incorrect name entered..'
    }
}

async function getEmployeeBySalary(salary){
    try{
        return new Promise((resolve,reject)=>{
            conn.query(`SELECT ID,FULL_NAME,SALARY FROM EMPLOYEES WHERE SALARY >= ?;`,[Number(salary)], (err,result) => {
                if (err) throw (err);
                    resolve(result);
            });
        });
    }
    catch(err){
        return `ERROR! No employees found with salary greater than or equal to Rs. ${salary}`;
    }
}


async function updateEmployee(updateParam,updatedVal, id ){
    let columnName=''
    const columns = { "name" : "FULL_NAME","dob":"DATE_OF_BIRTH","gender":"GENDER","departmentid":"DEPARTMENT_ID","phonenumber":"PHONE_NUMBER","salary":"SALARY"}

    try{    
        updateParam= updateParam.toLowerCase();
        columnName =  columns[updateParam]
        if (updateParam == 'departmentId' || updateParam == 'salary' ){
            updatedVal = Number(updatedVal);
        }
    }
    catch(err){
        return 'ERROR! Invalid column name. Please recheck the entered value.'
    }
    try{
            conn.query(`UPDATE EMPLOYEES SET  ${columnName} = ? WHERE ID = ?;`,[updatedVal, Number(id)]);
        
            return `Successfully updated employee ${id} with ${columnName} as ${updatedVal}`;
        }
    catch(err){
        return 'ERROR! Could not update the employee or record with given employee ID does not exist.';
    }

}

async function deleteEmployee(id){
    try {
        conn.query(`DELETE FROM EMPLOYEES WHERE ID = ${id}`);
        return `Deleted employee ${id} successfully`;
    }
    catch(err){
        return 'Error! Could not delete employee or employee record does not exist.'
    }
}

module.exports = { getDepartment, addEmployee, getAllEmployees, getEmployeeById, getEmployeeByName,getEmployeeBySalary , updateEmployee, deleteEmployee }