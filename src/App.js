import React, { Component } from 'react';
import { employees } from './Data/employees_Data';
import Employee from './components/Employee';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedDept: 'All'
    };
  }

  handleFilter = (dept) => {
    this.setState({ selectedDept: dept });
  }

  render() {
    const { selectedDept } = this.state;

    // Filter employees based on selected department
    const filteredEmployees = selectedDept === 'All'
      ? employees
      : employees.filter(emp => emp.department === selectedDept);

    const departments = ['All', 'IT', 'HR', 'Finance', 'Marketing'];

    return (
      <div className="container my-4">
        <h1 className="text-center mb-4">Employee Records Dashboard</h1>
        
        {/* Department Filter Buttons */}
        <div className="mb-4 text-center">
          {departments.map(dept => (
            <button
              key={dept}
              className={`btn m-1 ${selectedDept === dept ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => this.handleFilter(dept)}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Employee Cards */}
        <div className="d-flex flex-wrap justify-content-center">
          {filteredEmployees.length > 0 ? (
            filteredEmployees.map(emp => <Employee key={emp.id} employee={emp} />)
          ) : (
            <h4 className="text-danger">No employees found in {selectedDept} department.</h4>
          )}
        </div>
      </div>
    );
  }
}

export default App;
