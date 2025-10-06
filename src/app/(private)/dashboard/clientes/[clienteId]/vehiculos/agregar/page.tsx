"use client";
import React, { useState } from "react";
import { useParams } from "next/navigation";
import BreadcrumbItem from "../../../../../../../Common/BreadcrumbItem";
import Card from "react-bootstrap/Card";
import CardBody from "react-bootstrap/CardBody";
import CardHeader from "react-bootstrap/CardHeader";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Link from "next/link";

// Dummy client data to get information
const dummyClients = [
    {
        id: 1,
        firstName: "Juan Carlos",
        lastName: "Pérez",
        idNumber: "12345678"
    },
    {
        id: 2,
        firstName: "María Elena",
        lastName: "González",
        idNumber: "87654321"
    },
    {
        id: 3,
        firstName: "Roberto",
        lastName: "Silva",
        idNumber: "11223344"
    },
    {
        id: 4,
        firstName: "Ana Sofía",
        lastName: "Martínez",
        idNumber: "44332211"
    }
];

const AddVehicle = () => {
    const params = useParams();
    const clientId = parseInt(params.clienteId as string);
    
    // Find client
    const client = dummyClients.find(c => c.id === clientId);
    
    const [vehicleData, setVehicleData] = useState({
        brand: "",
        model: "",
        year: "",
        licensePlate: "",
        color: "",
        fuelType: "gasolina",
        mileage: "",
        chassisNumber: "",
        engineNumber: "",
        observations: "",
        registrationDate: new Date().toISOString().split('T')[0]
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setVehicleData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here would go the logic to save the vehicle
        console.log("Vehicle data:", { ...vehicleData, clientId });
        alert("Vehículo agregado exitosamente!");
        // Redirect to client's vehicle list
        window.location.href = `/dashboard/clientes/${clientId}/vehiculos`;
    };

    if (!client) {
        return (
            <React.Fragment>
                <BreadcrumbItem 
                    mainTitle="Dashboard" 
                    subTitle="Error" 
                />
                <Row>
                    <Col xl={12}>
                        <Alert variant="danger">
                            <Alert.Heading>Cliente no encontrado</Alert.Heading>
                            <p>El cliente que buscas no existe o ha sido eliminado.</p>
                            <hr />
                            <div className="d-flex justify-content-end">
                                <Link href="/dashboard/clientes" className="btn btn-outline-danger">
                                    Volver a lista de clientes
                                </Link>
                            </div>
                        </Alert>
                    </Col>
                </Row>
            </React.Fragment>
        );
    }

    return (
        <React.Fragment>
            <BreadcrumbItem 
                mainTitle="Dashboard" 
                subTitle="Agregar Vehículo" 
            />
            
            <Row>
                <Col xl={12}>
                    <Card>
                        <CardHeader>
                            <div className="d-flex align-items-center justify-content-between">
                                <div>
                                    <h5 className="mb-0">Agregar Vehículo</h5>
                                    <p className="text-muted mb-0">
                                        Cliente: <strong>{client.firstName} {client.lastName}</strong> (CI: {client.idNumber})
                                    </p>
                                </div>
                                <div className="d-flex gap-2">
                                    <Link href="/dashboard/clientes" className="btn btn-outline-secondary btn-sm">
                                        <i className="ti ti-users me-1"></i>
                                        Lista Clientes
                                    </Link>
                                    <Link href={`/dashboard/clientes/${clientId}/vehiculos`} className="btn btn-outline-primary btn-sm">
                                        <i className="ti ti-car me-1"></i>
                                        Ver Vehículos
                                    </Link>
                                </div>
                            </div>
                        </CardHeader>
                        <CardBody>
                            <Form onSubmit={handleSubmit}>
                                {/* Datos del Vehículo */}
                                <Row className="mb-4">
                                    <Col xs={12}>
                                        <h6 className="text-primary mb-3">
                                            <i className="ti ti-car me-2"></i>
                                            Información del Vehículo
                                        </h6>
                                    </Col>
                                    <Col md={4} className="mb-3">
                                        <Form.Label>Marca *</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="brand"
                                            value={vehicleData.brand}
                                            onChange={handleInputChange}
                                            placeholder="Ej: Toyota, Ford, Honda"
                                            required
                                        />
                                    </Col>
                                    <Col md={4} className="mb-3">
                                        <Form.Label>Modelo *</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="model"
                                            value={vehicleData.model}
                                            onChange={handleInputChange}
                                            placeholder="Ej: Corolla, Focus, Civic"
                                            required
                                        />
                                    </Col>
                                    <Col md={4} className="mb-3">
                                        <Form.Label>Año *</Form.Label>
                                        <Form.Control
                                            type="number"
                                            name="year"
                                            value={vehicleData.year}
                                            onChange={handleInputChange}
                                            placeholder="Ej: 2020"
                                            min="1980"
                                            max={new Date().getFullYear() + 1}
                                            required
                                        />
                                    </Col>
                                    <Col md={4} className="mb-3">
                                        <Form.Label>Placa/Chapa *</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="licensePlate"
                                            value={vehicleData.licensePlate}
                                            onChange={handleInputChange}
                                            placeholder="Ej: ABC-123"
                                            style={{textTransform: 'uppercase'}}
                                            required
                                        />
                                    </Col>
                                    <Col md={4} className="mb-3">
                                        <Form.Label>Color</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="color"
                                            value={vehicleData.color}
                                            onChange={handleInputChange}
                                            placeholder="Ej: Blanco, Negro, Azul"
                                        />
                                    </Col>
                                    <Col md={4} className="mb-3">
                                        <Form.Label>Combustible</Form.Label>
                                        <Form.Select
                                            name="fuelType"
                                            value={vehicleData.fuelType}
                                            onChange={handleInputChange}
                                        >
                                            <option value="gasolina">Gasolina</option>
                                            <option value="diesel">Diésel</option>
                                            <option value="gas">Gas/GLP</option>
                                            <option value="hibrido">Híbrido</option>
                                            <option value="electrico">Eléctrico</option>
                                        </Form.Select>
                                    </Col>
                                </Row>

                                {/* Información Técnica */}
                                <Row className="mb-4">
                                    <Col xs={12}>
                                        <h6 className="text-primary mb-3">
                                            <i className="ti ti-settings me-2"></i>
                                            Información Técnica
                                        </h6>
                                    </Col>
                                    <Col md={4} className="mb-3">
                                        <Form.Label>Kilometraje Actual</Form.Label>
                                        <Form.Control
                                            type="number"
                                            name="mileage"
                                            value={vehicleData.mileage}
                                            onChange={handleInputChange}
                                            placeholder="Km actuales"
                                            min="0"
                                        />
                                    </Col>
                                    <Col md={4} className="mb-3">
                                        <Form.Label>Número de Chasis</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="chassisNumber"
                                            value={vehicleData.chassisNumber}
                                            onChange={handleInputChange}
                                            placeholder="Número de chasis/VIN"
                                        />
                                    </Col>
                                    <Col md={4} className="mb-3">
                                        <Form.Label>Número de Motor</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="engineNumber"
                                            value={vehicleData.engineNumber}
                                            onChange={handleInputChange}
                                            placeholder="Número de motor"
                                        />
                                    </Col>
                                </Row>

                                {/* Observaciones */}
                                <Row className="mb-4">
                                    <Col xs={12}>
                                        <h6 className="text-primary mb-3">
                                            <i className="ti ti-notes me-2"></i>
                                            Información Adicional
                                        </h6>
                                    </Col>
                                    <Col xs={12} className="mb-3">
                                        <Form.Label>Observaciones</Form.Label>
                                        <Form.Control
                                            as="textarea"
                                            rows={4}
                                            name="observations"
                                            value={vehicleData.observations}
                                            onChange={handleInputChange}
                                            placeholder="Observaciones sobre el vehículo, estado, modificaciones, etc. (opcional)"
                                        />
                                    </Col>
                                </Row>

                                {/* Botones */}
                                <Row>
                                    <Col xs={12} className="text-end">
                                        <Link href={`/dashboard/clientes/${clientId}/vehiculos`} className="btn btn-secondary me-2">
                                            Cancelar
                                        </Link>
                                        <Button type="submit" variant="success">
                                            <i className="ti ti-device-floppy me-1"></i>
                                            Agregar Vehículo
                                        </Button>
                                    </Col>
                                </Row>
                            </Form>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </React.Fragment>
    );
};

export default AddVehicle; 