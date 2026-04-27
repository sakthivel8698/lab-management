import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteLab } from "../features/labs/labSlice";
import { CiSearch } from "react-icons/ci";
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import { provideGlobalGridOptions } from 'ag-grid-community';
import { Button } from "react-bootstrap";
provideGlobalGridOptions({ theme: "legacy" });
ModuleRegistry.registerModules([AllCommunityModule]);

function GridComponent({ onEdit, handleDelete }) {
  const labs = useSelector(state => state.labs.labs);
  const dispatch = useDispatch();
  const [searchText, setSearchText] = useState("");

  const cols = [
    { headerName: "ID", field: "id", onCellClicked: p => onEdit(p.data) },
    { headerName: "Lab Name", field: "labName" },
    { headerName: "Location", field: "location" },
    { headerName: "Contact Person", field: "contactPerson" },
    { headerName: "Contact Number", field: "contactNumber" },
    { headerName: "Services", field: "services" },
    {
      headerName: "Status",
      cellRenderer: p => (

        <>
          <span className={p?.data?.status === 'active' ? 'active' : 'inActive'}>{p?.data?.status === 'active' ? 'Active' : 'In Active'}</span>
        </>
      )
    },
    {
      headerName: "Action",
      cellRenderer: p => (
        <div className="d-flex align-items-center gap-2 h-100">
          <Button size='sm' onClick={() => onEdit(p.data)} variant="success">Edit</Button>
          <Button size='sm' onClick={() => handleDelete(p.data.id)} variant="danger">Delete</Button>
        </div>
      )
    }
  ];

  return (
    <div className="mt-3">
      <div className="search-container mb-2">
        <CiSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search labs..."
          onChange={(e) => setSearchText(e.target.value)}
          className="search-input"
        />
      </div>


      <div className="ag-theme-quartz" style={{ height: 400, width: "100%" }}>
        <AgGridReact
          rowData={labs}
          columnDefs={cols}
          // pagination={true}
          quickFilterText={searchText}
        />
      </div>


    </div>

  );
}


export default GridComponent