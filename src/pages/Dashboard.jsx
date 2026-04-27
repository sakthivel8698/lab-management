import React, { useState } from 'react'
import GridComponent from '../components/GridComponent';
import ModalComponent from "../components/ModalComponent";
import { useDispatch } from "react-redux";
import { addLab, deleteLab, updateLab } from "../features/labs/labSlice";
import { toast } from "react-toastify";
import { Button } from 'react-bootstrap';

function Dashboard() {
  const [show, setShow] = useState(false);
  const [editData, setEditData] = useState(null);
  const dispatch = useDispatch();

  const handleSubmit = (data) => {
    if (editData) {
      dispatch(updateLab(data));
      toast.success("Successfully Updated");
    } else {
      dispatch(addLab({ ...data, id: Date.now() }));
      toast.success("Successfully Added");
    }
    setShow(false);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete");

    if (confirmDelete) {
      dispatch(deleteLab(id));
      toast.success("Successfully Deleted");
    }
  }

  return (
    <div className='p-3'>
      <div className='header-section'>
        <h3>Lab Management</h3>
        <Button onClick={() => { setShow(true); setEditData(null) }}>
          + Add Lab
        </Button>
      </div>

      <GridComponent onEdit={(d) => { setEditData(d); setShow(true); }} handleDelete={handleDelete} />

      <ModalComponent
        show={show}
        onHide={() => setShow(false)}
        onSubmit={handleSubmit}
        defaultValues={editData}
      />
    </div>
  )
}

export default Dashboard