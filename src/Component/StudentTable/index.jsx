import React, { Component } from 'react'
import './style.css'
import { data } from '../../utils/data'

class StudentTable extends Component {
  constructor(props) {
    super(props);
    this.state = {
      students: data.map(s => ({ ...s, edit: false })), // har bir student uchun edit flag
      selected: 'firstname',
      firstname: '',
      lastname: ''
    };
  }

  render() {
    const onDelete = (id) => {
      const res = this.state.students.filter(value => value.id !== id);
      this.setState({ students: res });
    };

    const onSearch = (e) => {
      const res = data.filter(value =>
        value[this.state.selected].toLowerCase().includes(e.target.value.toLowerCase())
      );
      this.setState({ students: res });
    };


    const onSelect = (e) => {
      this.setState({ selected: e.target.value });
    };


    const onChange = (e) => {
      const { name, value } = e.target;
      this.setState({ [name]: value });
    };


    const onAdd = () => {
      const newStudent = {
        id: this.state.students.length + 1,
        firstname: this.state.firstname,
        lastname: this.state.lastname,
        edit: false
      };
      this.setState({
        students: [...this.state.students, newStudent],
        firstname: '',
        lastname: ''
      });
    };


    const onUpdate = (id) => {
      this.setState(prevState => ({
        students: prevState.students.map(student => {
          if (student.id === id) {
            // agar edit false bo‘lsa – edit rejimiga o‘tadi
            // agar edit true bo‘lsa – tahrirlangan qiymatlarni saqlaydi
            return { ...student, edit: !student.edit };
          }
          return student;
        })
      }));
    };

    // Input change 
    const onEditChange = (e, id) => {
      const { name, value } = e.target;
      this.setState(prevState => ({
        students: prevState.students.map(student =>
          student.id === id ? { ...student, [name]: value } : student
        )
      }));
    };

    return (
      <div className='container'>
        <h3>Student Table</h3>

        <input onChange={onSearch} type="text" className="search" placeholder="Search..." />
        <select onChange={onSelect}>
          <option value="firstname">First Name</option>
          <option value="lastname">Last Name</option>
        </select>

        <table border="1px solid black">
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {this.state.students.map((value) => (
              <tr key={value.id}>
                <td>{value.id}</td>
                <td>
                  {value.edit ? ( <input type="text" name="firstname" value={value.firstname} onChange={(e) => onEditChange(e, value.id)}/> ) 
                  : ( value.firstname )
                  }
                </td>
                <td>
                  {value.edit ? (
                    <input type="text" name="lastname" value={value.lastname} onChange={(e) => onEditChange(e, value.id)} />) 
                    : ( value.lastname)}
                </td>
                <td>
                  <button onClick={() => onUpdate(value.id)}>
                    {value.edit ? 'Save' : 'Edit'}
                  </button>
                  <button onClick={() => onDelete(value.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <br />

        <input value={this.state.firstname} onChange={onChange} name='firstname' type="text" placeholder='Firstname'/>
        <input value={this.state.lastname} onChange={onChange} name='lastname' type="text" placeholder='Lastname' />
        <button onClick={onAdd}>Add Student</button>
      </div>
    );
  }
}

export default StudentTable;
