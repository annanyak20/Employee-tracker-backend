const express = require('express');
const router = express.Router();


const { getDept, addEmp, getAllEmp, getEmpById, getEmpByName, getEmpBySal, updateEmp, deleteEmp } = require('../controller/empController.js');

router.post('/addEmployees', async (req,res) => {
    const {name,dob,gender,phoneNum, departmentId, salary} = req.body; 
    const info = await addEmp(name,dob,gender,phoneNum, Number(departmentId), Number(salary));
    res.send(info);
});

router.get('/departments', async (req, res) => {
  const data = await getDept();
  res.send(JSON.stringify(data));
})
router.get('/showEmployees', async (req,res)=>{
  const data = await getAllEmp();
  res.send(JSON.stringify(data));
});

router.get('/showEmployeesById/:id', async (req,res)=>{
  const { id } = req.params;
  const data = await getEmpById(Number(id));
  res.send(data);
});

router.get('/showEmployeesByName/:name', async (req,res)=>{
  const { name } = req.params;
  const data = await getEmpByName(name);
  res.send(data);
});

router.get('/showEmployeesBySalary/:salary', async(req,res) => {
  const { salary } = req.params;
  const data = await getEmpBySal(Number(salary));
  res.send(data)
})

router.put('/updateEmployees/:updateParam', async (req,res) => {
  const { updateParam } = req.params;
  const { updatedVal , id } = req.body;
  const data = await updateEmp(updateParam, updatedVal, Number(id));
  res.send(data);
});

router.delete('/deleteEmployees/:id', async (req,res) => {
  const { id } = req.params;
  const data = await deleteEmp(Number(id));
  res.send(data);
});

module.exports = router;