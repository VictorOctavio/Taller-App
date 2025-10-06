"use client";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import BreadcrumbItem from "../../../../../../../../Common/BreadcrumbItem";
import Card from "react-bootstrap/Card";
import CardBody from "react-bootstrap/CardBody";
import CardHeader from "react-bootstrap/CardHeader";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Link from "next/link";

// Dummy data to simulate fetching vehicle and client info
const dummyClients = [
    {
        id: 1,
        firstName: "Juan Carlos",
        lastName: "Pérez",
        vehicles: [
            { id: 1, brand: "Toyota", model: "Corolla", year: 2020, licensePlate: "ABC-123", color: "Blanco", fuelType: "gasolina", mileage: 45000, chassisNumber: "1234567890", engineNumber: "ENG123456" },
            { id: 2, brand: "Honda", model: "Civic", year: 2018, licensePlate: "XYZ-789", color: "Negro", fuelType: "gasolina", mileage: 65000, chassisNumber: "0987654321", engineNumber: "ENG654321" }
        ]
    },
    {
        id: 2,
        firstName: "María Elena",
        lastName: "González",
        vehicles: [
            { id: 3, brand: "Ford", model: "Focus", year: 2019, licensePlate: "DEF-456", color: "Azul", fuelType: "gasolina", mileage: 55000, chassisNumber: "1122334455", engineNumber: "ENG789012" }
        ]
    },
    {
        id: 4,
        firstName: "Ana Sofía",
        lastName: "Martínez",
        vehicles: [
            { id: 4, brand: "Nissan", model: "Sentra", year: 2021, licensePlate: "GHI-789", color: "Rojo", fuelType: "gasolina", mileage: 25000, chassisNumber: "5566778899", engineNumber: "ENG345678" },
            { id: 5, brand: "Chevrolet", model: "Onix", year: 2022, licensePlate: "JKL-012", color: "Blanco", fuelType: "gasolina", mileage: 15000, chassisNumber: "9988776655", engineNumber: "ENG901234" },
            { id: 6, brand: "Volkswagen", model: "Gol", year: 2020, licensePlate: "MNO-345", color: "Gris", fuelType: "gasolina", mileage: 40000, chassisNumber: "1357924680", engineNumber: "ENG567890" }
        ]
    }
];

const EditVehicle = () => {
    const params = useParams();
    const clientId = parseInt(params.clienteId as string);
    const vehicleId = parseInt(params.vehicleId as string);
    
    // Find client and vehicle
    const clientData = dummyClients.find(c => c.id === clientId);
    const vehicleToEdit = clientData?.vehicles.find(v => v.id === vehicleId);
    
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
        observations: ""
    });

    // Load vehicle data when component mounts
    useEffect(() => {
        if (vehicleToEdit) {
            setVehicleData({
                brand: vehicleToEdit.brand || "",
                model: vehicleToEdit.model || "",
                year: vehicleToEdit.year?.toString() || "",
                licensePlate: vehicleToEdit.licensePlate || "",
                color: vehicleToEdit.color || "",
                fuelType: vehicleToEdit.fuelType || "gasolina",
                mileage: vehicleToEdit.mileage?.toString() || "",
                chassisNumber: vehicleToEdit.chassisNumber || "",
                engineNumber: vehicleToEdit.engineNumber || "",
                observations: ""
            });
        }
    }, [vehicleToEdit]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setVehicleData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here would go the logic to update the vehicle
        console.log("Updated vehicle data:", { ...vehicleData, clientId, vehicleId });
        alert("¡Vehículo actualizado exitosamente!");
        // Redirect to client's vehicle list
        window.location.href = `/dashboard/clientes/${clientId}/vehiculos`;
    };

    if (!clientData) {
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

    if (!vehicleToEdit) {
        return (
            <React.Fragment>
                <BreadcrumbItem 
                    mainTitle="Dashboard" 
                    subTitle="Error" 
                />
                <Row>
                    <Col xl={12}>
                        <Alert variant="warning">
                            <Alert.Heading>Vehículo no encontrado</Alert.Heading>
                            <p>El vehículo que intentas editar no existe o ha sido eliminado.</p>
                            <hr />
                            <div className="d-flex justify-content-end">
                                <Link href={`/dashboard/clientes/${clientId}/vehiculos`} className="btn btn-outline-warning">
                                    Volver a vehículos del cliente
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
                subTitle="Editar Vehículo" 
            />
            
            <Row>
                <Col xl={12}>
                    <Card>
                        <CardHeader>
                            <div className="d-flex align-items-center justify-content-between">
                                <div>
                                    <h5 className="mb-0">Editar Vehículo</h5>
                                    <p className="text-muted mb-0">
                                        Cliente: <strong>{clientData.firstName} {clientData.lastName}</strong> • 
                                        Vehículo: <strong>{vehicleToEdit.brand} {vehicleToEdit.model}</strong>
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
                                            placeholder="Observaciones sobre cambios realizados, estado actual, etc. (opcional)"
                                        />
                                    </Col>
                                </Row>

                                {/* Botones */}
                                <Row>
                                    <Col xs={12} className="text-end">
                                        <Link href={`/dashboard/clientes/${clientId}/vehiculos`} className="btn btn-secondary me-2">
                                            Cancelar
                                        </Link>
                                        <Button type="submit" variant="primary">
                                            <i className="ti ti-device-floppy me-1"></i>
                                            Guardar Cambios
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

export default EditVehicle; 