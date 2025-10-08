import React, { useEffect, useState, useRef  } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css'; // Core grid CSS
import 'ag-grid-community/styles/ag-theme-quartz.css'; // Theme
import './App.css';

import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
ModuleRegistry.registerModules([AllCommunityModule]);


function App() {


const columnDefs= [
    { headerName: "User ID", field: "serialNumber" },
    { headerName: "SSO ID", field: "userId",}, 
    {headerName: "First Name",field: "firstName",},
    { headerName: "Last Name", field: "lastName" },
    { headerName: "Region", field: "region" },
    { headerName: "Department", field: "department" },
    { headerName: "Sub Department", field: "subDepartment" },

    ]


const defaultColDef={
  sortable:true,  
  flex:1,filter:true,  
}

  const [quickFilterText, setQuickFilterText] = useState('');

  const onFilterTextBoxChanged = (event) => {
    setQuickFilterText(event.target.value);
  };

const onGridReady=(params)=>{
  console.log("grid is ready")
  //fetch("http://localhost:8080/Employee/Byuserid/john_doe").then(resp=>resp.json())
  fetch("http://localhost:8080/EmployeeRights/Byuserid/john_doe").then(resp=>resp.json())

  .then(resp=>{console.log(resp)
    params.api.applyTransaction({add:resp})})
}
  return (
    <div className="App">
      <h1 align="center">Workflow Access Management</h1>
      <h3>User Rights</h3>
      <div className="ag-theme-alpine" style={ {height: '400px'} }>
	  <input
        type="text"
        onInput={onFilterTextBoxChanged}
        placeholder="Search..."
        style={{ marginBottom: '10px', padding: '5px' }}
      />
        <AgGridReact
            columnDefs={columnDefs}
            // rowData={rowData}
            defaultColDef={defaultColDef}
            onGridReady={onGridReady}>
        </AgGridReact>
      </div>
    </div>
  );
}

export default App;