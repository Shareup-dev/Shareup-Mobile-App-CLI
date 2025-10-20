import authAxios from './authAxios';

class EmployeeService {
  getEmployees = async () => {
    const result = await authAxios.get('/v1/employees/');
    return result;
  };

  createEmployee = async (employee) => {
    const result = await authAxios.post('/v1/employees/', employee);
    return result;
  };

  getEmployeeById = async (employeeId) => {
    const result = await authAxios.get(`/v1/employees/${employeeId}`);
    return result;
  };

  updateEmployee = async (employee, employeeId) => {
    const result = await authAxios.put(`/v1/employees/${employeeId}`, employee);
    return result;
  };

  deleteEmployee = async (employeeId) => {
    const result = await authAxios.delete(`/v1/employees/${employeeId}`);
    return result;
  };
}

export default new EmployeeService();
