"use client";
import React from "react";
import { useParams } from "next/navigation";
import BreadcrumbItem from "../../../../../../Common/BreadcrumbItem";
import Card from "react-bootstrap/Card";
import CardBody from "react-bootstrap/CardBody";
import CardHeader from "react-bootstrap/CardHeader";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Alert from "react-bootstrap/Alert";
import Link from "next/link";

const EditClient = () => {
    const params = useParams();
    const clientId = params.clienteId;

    return (
        <React.Fragment>
            <BreadcrumbItem 
                mainTitle="Dashboard" 
                subTitle="Editar Cliente" 
            />
            
            <Row>
                <Col xl={12}>
                    <Card>
                        <CardHeader>
                            <div className="d-flex align-items-center justify-content-between">
                                <h5 className="mb-0">Editar Cliente</h5>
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
                            <Alert variant="info" className="d-flex align-items-center">
                                <i className="ti ti-info-circle me-3" style={{fontSize: '1.5rem'}}></i>
                                <div>
                                    <Alert.Heading className="mb-1">Página en Desarrollo</Alert.Heading>
                                    <p className="mb-0">
                                        <strong>Página para editar la información de un cliente.</strong> 
                                        Aquí podrás modificar los datos personales del cliente seleccionado, 
                                        como nombre, apellido, cédula, teléfono, email y dirección.
                                    </p>
                                </div>
                            </Alert>
                            
                            <div className="text-center py-5">
                                <i className="ti ti-edit-circle text-muted" style={{fontSize: '4rem'}}></i>
                                <h4 className="mt-3 text-muted">Funcionalidad Próximamente</h4>
                                <p className="text-muted">
                                    Esta página permitirá editar los datos del cliente ID: <strong>{clientId}</strong>
                                </p>
                                <div className="mt-4">
                                    <Link href="/dashboard/clientes" className="btn btn-primary me-2">
                                        <i className="ti ti-arrow-left me-1"></i>
                                        Volver a Lista de Clientes
                                    </Link>
                                    <Link href={`/dashboard/clientes/${clientId}/vehiculos`} className="btn btn-outline-primary">
                                        <i className="ti ti-car me-1"></i>
                                        Ver Vehículos del Cliente
                                    </Link>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </React.Fragment>
    );
};

export default EditClient; 