"use client";
import React, { useState } from "react";
import BreadcrumbItem from "../../../../../Common/BreadcrumbItem";
import Card from "react-bootstrap/Card";
import CardBody from "react-bootstrap/CardBody";
import CardHeader from "react-bootstrap/CardHeader";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Link from "next/link";

const AddClient = () => {
    const [clientData, setClientData] = useState({
        // Personal data
        firstName: "",
        lastName: "",
        idNumber: "",
        phone: "",
        email: "",
        address: "",
        avatar: "",
        observations: "",
        registrationDate: new Date().toISOString().split('T')[0]
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setClientData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here would go the logic to save the client
        console.log("Client data:", clientData);
        alert("Cliente agregado exitosamente! Ahora puedes agregarle vehículos.");
        // Redirect to client list
        window.location.href = "/dashboard/clientes";
    };

    return (
        <React.Fragment>
            <BreadcrumbItem 
                mainTitle="Dashboard" 
                subTitle="Agregar Cliente" 
            />
            
            <Row>
                <Col xl={12}>
                    <Card>
                        <CardHeader>
                            <div className="d-flex align-items-center justify-content-between">
                                <h5 className="mb-0">Registrar Nuevo Cliente</h5>
                                <Link href="/dashboard" className="btn btn-outline-secondary btn-sm">
                                    <i className="ti ti-arrow-left me-1"></i>
                                    Volver al Dashboard
                                </Link>
                            </div>
                        </CardHeader>
                        <CardBody>
                            <Form onSubmit={handleSubmit}>
                                {/* Datos Personales */}
                                <Row className="mb-4">
                                    <Col xs={12}>
                                        <h6 className="text-primary mb-3">
                                            <i className="ti ti-user me-2"></i>
                                            Datos Personales
                                        </h6>
                                    </Col>
                                    <Col md={6} className="mb-3">
                                        <Form.Label>Nombre *</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="firstName"
                                            value={clientData.firstName}
                                            onChange={handleInputChange}
                                            placeholder="Ingrese el nombre"
                                            required
                                        />
                                    </Col>
                                    <Col md={6} className="mb-3">
                                        <Form.Label>Apellido *</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="lastName"
                                            value={clientData.lastName}
                                            onChange={handleInputChange}
                                            placeholder="Ingrese el apellido"
                                            required
                                        />
                                    </Col>
                                    <Col md={6} className="mb-3">
                                        <Form.Label>Cédula/DNI *</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="idNumber"
                                            value={clientData.idNumber}
                                            onChange={handleInputChange}
                                            placeholder="Ej: 12345678"
                                            required
                                        />
                                    </Col>
                                    <Col md={6} className="mb-3">
                                        <Form.Label>Teléfono *</Form.Label>
                                        <Form.Control
                                            type="tel"
                                            name="phone"
                                            value={clientData.phone}
                                            onChange={handleInputChange}
                                            placeholder="Ej: +595 981 123456"
                                            required
                                        />
                                    </Col>
                                    <Col md={6} className="mb-3">
                                        <Form.Label>Email</Form.Label>
                                        <Form.Control
                                            type="email"
                                            name="email"
                                            value={clientData.email}
                                            onChange={handleInputChange}
                                            placeholder="ejemplo@correo.com"
                                        />
                                    </Col>
                                    <Col md={6} className="mb-3">
                                        <Form.Label>Dirección</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="address"
                                            value={clientData.address}
                                            onChange={handleInputChange}
                                            placeholder="Dirección completa"
                                        />
                                    </Col>
                                    <Col md={6} className="mb-3">
                                        <Form.Label>Foto de Perfil</Form.Label>
                                        <Form.Control
                                            type="file"
                                            name="avatar"
                                            accept="image/*"
                                            onChange={handleInputChange}
                                        />
                                        <Form.Text className="text-muted small">
                                            <i className="ti ti-info-circle me-1"></i>
                                            Formatos soportados: JPG, PNG, GIF (máx. 2MB)
                                        </Form.Text>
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
                                            value={clientData.observations}
                                            onChange={handleInputChange}
                                            placeholder="Observaciones sobre el cliente (opcional)"
                                        />
                                    </Col>
                                </Row>

                                {/* Botones */}
                                <Row>
                                    <Col xs={12} className="text-end">
                                        <Link href="/dashboard/clientes" className="btn btn-secondary me-2">
                                            Cancelar
                                        </Link>
                                        <Button type="submit" variant="primary">
                                            <i className="ti ti-device-floppy me-1"></i>
                                            Guardar Cliente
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

export default AddClient; 