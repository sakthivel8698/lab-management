import React from "react";
import { Modal } from "react-bootstrap";
import DynamicForm from "./DynamicForm";

export default function ModalComponent({ show, onHide, onSubmit, defaultValues }) {
  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Lab Form</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <DynamicForm onSubmit={onSubmit} defaultValues={defaultValues}/>
      </Modal.Body>
    </Modal>
  );
}
