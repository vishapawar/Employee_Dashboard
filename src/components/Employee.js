import React, { Component } from 'react';

class Employee extends Component {
  render() {
    const { name, age, department, designation, salary, location } = this.props.employee;
    return (
      <div className="card m-2 p-3 shadow" style={{ width: '18rem' }}>
        <h5 className="card-title">{name}</h5>
        <p className="card-text"><strong>Age:</strong> {age}</p>
        <p className="card-text"><strong>Department:</strong> {department}</p>
        <p className="card-text"><strong>Designation:</strong> {designation}</p>
        <p className="card-text"><strong>Salary:</strong> ₹{salary}</p>
        <p className="card-text"><strong>Location:</strong> {location}</p>
      </div>
    );
  }
}

export default Employee;
