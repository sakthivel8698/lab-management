import React, { useEffect } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { Form, Button, Row, Col, Card } from "react-bootstrap";
import Select from "react-select";
import { MdDeleteOutline } from "react-icons/md";

const paramOptions = {
  oil: ["Viscosity", "Temperature"],
  water: ["Turbidity"],
  metal: ["Hardness", "Tensile Strength"],
  air: ["Organic Pollutants"]
};

const statusOptions = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" }
];

const servicesOptions = [
  { value: "Chemical Analysis", label: "Chemical Analysis" },
  { value: "Oil Testing", label: "Oil Testing" },
  { value: "Water Quality", label: "Water Quality" },
  { value: "Material Testing", label: "Material Testing" },
  { value: "Environmental Testing", label: "Environmental Testing" }
];

const sampleTypeOptions = [
  { value: "oil", label: "Oil" },
  { value: "water", label: "Water" },
  { value: "metal", label: "Metal" },
  { value: "air", label: "Air" }
];

export default function LabForm({ onSubmit, defaultValues }) {
  const { register, handleSubmit, control, watch, setValue, reset, formState: { errors } } = useForm({
    defaultValues: {
      labName: "",
      location: "",
      contactPerson: "",
      contactNumber: "",
      status: "",
      services: [],
      testMethods: [
        { method: "", sampleType: "", parameters: [] }
      ]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "testMethods"
  });

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  return (
    <Form onSubmit={handleSubmit(onSubmit)} className="p-3 pt-0">

      <Row>
        <Col md={6}>
          <Form.Label>Lab Name <span className="text-danger">*</span></Form.Label>
          <Form.Control {...register("labName", { required: "Lab Name is required" })} placeholder="Lab Name" />
          {errors.labName && (
            <p className="text-danger">{errors.labName.message}</p>
          )}
        </Col>

        <Col md={6}>
          <Form.Label>Location <span className="text-danger">*</span></Form.Label>
          <Form.Control {...register("location", { required: "Location is required" })} placeholder="Location" />
          {errors.location && (
            <p className="text-danger">{errors.location.message}</p>
          )}
        </Col>

        <Col md={6} className="mt-2">
          <Form.Label>Contact Person <span className="text-danger">*</span></Form.Label>
          <Form.Control {...register("contactPerson", { required: "Contact Person is required" })} placeholder="Contact Person" />
          {errors.contactPerson && (
            <p className="text-danger">{errors.contactPerson.message}</p>
          )}
        </Col>

        <Col md={6} className="mt-2">
          <Form.Label>Contact Number <span className="text-danger">*</span></Form.Label>
          <Form.Control {...register("contactNumber", { required: "Contact Number is required" })} placeholder="Contact Number" />
          {errors.contactNumber && (
            <p className="text-danger">{errors.contactNumber.message}</p>
          )}
        </Col>

        <Col md={6} className="mt-2">
          <Form.Label>Status <span className="text-danger">*</span></Form.Label>
          <Controller
            control={control}
            rules={{ required: "Status is required" }}
            name="status"
            render={({ field }) => (
              <Select
                options={statusOptions}
                value={statusOptions.find(opt => opt.value === field.value)}
                onChange={(val) => field.onChange(val.value)}
                placeholder='Status'
              />
            )}
          />
          {errors.status && (
            <p className="text-danger">{errors.status.message}</p>
          )}
        </Col>

        <Col md={6} className="mt-2">
          <Form.Label>Services Offered <span className="text-danger">*</span></Form.Label>
          <Controller
            control={control}
            name="services"
            rules={{ required: "Services is required" }}
            render={({ field }) => (
              <Select
                options={servicesOptions}
                placeholder='Services Offered'
                isMulti
                value={servicesOptions.filter(opt =>
                  field.value?.includes(opt.value)
                )}
                onChange={(val) =>
                  field.onChange(val.map(v => v.value))
                }
              />
            )}
          />
          {errors.services && (
            <p className="text-danger">{errors.services.message}</p>
          )}
        </Col>
      </Row>

      <div className="d-flex justify-content-between align-items-center mt-4">
        <h6>Test Methods</h6>
        <Button
          size="sm"
          onClick={() =>
            append({ method: "", sampleType: "", parameters: [] })
          }
        >
          + Add Test Method
        </Button>
      </div>

      {fields.map((item, index) => {

        const selectedSample = watch(`testMethods.${index}.sampleType`);
        const params = paramOptions[selectedSample] || [];

        return (
          <Card key={item.id} className="p-3 mt-2 position-relative">
            <Row>
              <Col md={4}>
                <Form.Label>Method <span className="text-danger">*</span></Form.Label>
                <Form.Control
                  {...register(`testMethods.${index}.method`, {
                    required: "Method is required"
                  })}
                  placeholder="Method"
                />
                {errors.testMethods?.[index]?.method && (
                  <p className="text-danger">
                    {errors.testMethods[index].method.message}
                  </p>
                )}
              </Col>

              <Col md={4}>
                <Form.Label>Sample Type <span className="text-danger">*</span></Form.Label>
                <Controller
                  control={control}
                  name={`testMethods.${index}.sampleType`}
                  rules={{ required: "Sample Type is required" }}
                  render={({ field }) => (
                    <Select
                      options={sampleTypeOptions}
                      value={sampleTypeOptions.find(
                        (opt) => opt.value === field.value
                      )}
                      placeholder='Sample Type'
                      onChange={(val) => {
                        field.onChange(val.value);
                        setValue(
                          `testMethods.${index}.parameters`,
                          paramOptions[val.value] || []
                        );
                      }}
                    />
                  )}
                />
                {errors.testMethods?.[index]?.sampleType && (
                  <p className="text-danger">
                    {errors.testMethods[index].sampleType.message}
                  </p>
                )}
              </Col>

              <Col md={4}>
                <Form.Label>Parameters</Form.Label>

                <div>
                  {params?.length == 0 && 'No Data'}
                  {params?.map((p, i) => (
                    <span
                      key={i}
                      style={{
                        background: "#e6f0ff",
                        padding: "5px 10px",
                        margin: "3px",
                        display: "inline-block",
                        borderRadius: "5px",
                        fontSize: "12px"
                      }}
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </Col>
            </Row>

            <button
              className="remove-btn"
              onClick={() => remove(index)}
            >
              <MdDeleteOutline />
            </button>
          </Card>
        );
      })}

      {/* FOOTER */}
      <div className="d-flex justify-content-end mt-4">
        <Button variant="secondary" className="me-2">
          Cancel
        </Button>
        <Button type="submit">Save</Button>
      </div>
    </Form>
  );
}