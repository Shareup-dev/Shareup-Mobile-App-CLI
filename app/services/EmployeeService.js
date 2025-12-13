import AuthAxios from './authAxios';

class EmployeeService {
  async getEmployee(employeeId) {
    try {
      const response = await AuthAxios.get(`/employees/${employeeId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching employee:', error);
      throw error;
    }
  }

  async getEmployees(organizationId, page = 1, limit = 50) {
    try {
      const response = await AuthAxios.get(
        `/employees?organizationId=${organizationId}&page=${page}&limit=${limit}`,
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching employees:', error);
      throw error;
    }
  }

  async updateEmployee(employeeId, employeeData) {
    try {
      const response = await AuthAxios.put(
        `/employees/${employeeId}`,
        employeeData,
      );
      return response.data;
    } catch (error) {
      console.error('Error updating employee:', error);
      throw error;
    }
  }

  async updateEmployeeStatus(employeeId, status) {
    try {
      const response = await AuthAxios.put(`/employees/${employeeId}/status`, {
        status,
      });
      return response.data;
    } catch (error) {
      console.error('Error updating employee status:', error);
      throw error;
    }
  }

  async getEmployeeTimeEntries(employeeId, startDate, endDate) {
    try {
      const response = await AuthAxios.get(
        `/employees/${employeeId}/time-entries?start=${startDate}&end=${endDate}`,
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching employee time entries:', error);
      throw error;
    }
  }

  async searchEmployees(query, organizationId) {
    try {
      const response = await AuthAxios.get(
        `/employees/search?q=${query}&organizationId=${organizationId}`,
      );
      return response.data;
    } catch (error) {
      console.error('Error searching employees:', error);
      throw error;
    }
  }
}

export default new EmployeeService();
