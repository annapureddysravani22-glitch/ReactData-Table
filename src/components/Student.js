import React from 'react'
import DataTable from 'react-data-table-component';
import 'bootstrap/dist/css/bootstrap.min.css';
const Student = () => {
    const data = [
        { "id": 1, "name": "Sravani", "email": "sravani@gmail.com" },
        { "id": 2, "name": "vasantha", "email": "vasantha@gmail.com" },
        { "id": 3, "name": "sudha", "email": "sudha@gmail.com" },
        { "id": 4, "name": "keerthi", "email": "keerthi@gmail.com" },
        { "id": 5, "name": "vaishnavi", "email": "vaishnavi@gmail.com" },
        { "id": 6, "name": "aslesha", "email": "aslesha@gmail.com" },
    ];
    const columns = [
        {
            name: 'ID',
            selector: row => row.id,
        },
        {
            name: 'NAME',
            selector: row => row.name,
        },
        {
            name: 'EMAIL',
            selector: row => row.email,
        },
        {
            name: "Actions",
            cell: (row) => (
                <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-primary" >View</button>
                    <button className="btn btn-sm btn-warning">Edit</button>
                    <button className="btn btn-sm btn-danger" >Delete</button>
                </div>
            ),
        }
    ];
    return (
        <div>
            <DataTable
            title="Student List"
                columns={columns}
                data={data}
                pagination
                striped
                selectableRows
            />
        </div>
    )
}

export default Student
