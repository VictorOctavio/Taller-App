"use client";
import React from "react";
import { useParams } from "next/navigation";
import BreadcrumbItem from "../../../../../../../../Common/BreadcrumbItem";
import Card from "react-bootstrap/Card";
import CardBody from "react-bootstrap/CardBody";
import CardHeader from "react-bootstrap/CardHeader";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Alert from "react-bootstrap/Alert";
import Table from "react-bootstrap/Table";
import Badge from "react-bootstrap/Badge";
import Link from "next/link";

const VehicleHistory = () => {
    const params = useParams();
    const clientId = params.clienteId;
    const vehicleId = params.vehicleId;

    // Dummy data for demonstration
    const dummyServices = [
        {
            id: 1,
            date: "2024-01-15",
            service: "Cambio de aceite",
            description: "Cambio de aceite y filtro, revisión general",
            cost: 150000,
            status: "completado"
        },
        {
            id: 2,
            date: "2024-02-20",
            service: "Revisión de frenos",
            description: "Cambio de pastillas y discos de freno delanteros",
            cost: 320000,
            status: "completado"
        },
        {
            id: 3,
            date: "2024-03-10",
            service: "Alineación y balanceo",
            description: "Alineación y balanceo de las 4 ruedas",
            cost: 80000,
            status: "pendiente"
        }
    ];

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('es-PY', {
            style: 'currency',
            currency: 'PYG',
            minimumFractionDigits: 0
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const getStatusBadge = (status: string) => {
        switch(status) {
            case 'completado':
                return <Badge bg="success">Completado</Badge>;
            case 'pendiente':
                return <Badge bg="warning">Pendiente</Badge>;
            case 'en_proceso':
                return <Badge bg="info">En Proceso</Badge>;
            default:
                return <Badge bg="secondary">{status}</Badge>;
        }
    };

    return (
        <React.Fragment>
            <BreadcrumbItem 
                mainTitle="Dashboard" 
                subTitle="Historial de Servicios" 
            />
            
            <Row>
                <Col xl={12}>
                    <Card>
                        <CardHeader>
                            <div className="d-flex align-items-center justify-content-between">
                                <div>
                                    <h5 className="mb-0">Historial de Servicios</h5>
                                    <p className="text-muted mb-0">
                                        Vehículo ID: <strong>{vehicleId}</strong> • Cliente ID: <strong>{clientId}</strong>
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
                                    <Link href={`/dashboard/clientes/${clientId}/vehiculos/${vehicleId}/servicio/nuevo`} className="btn btn-success btn-sm">
                                        <i className="ti ti-plus me-1"></i>
                                        Nuevo Servicio
                                    </Link>
                                </div>
                            </div>
                        </CardHeader>
                        <CardBody>
                            <Alert variant="info" className="d-flex align-items-center mb-4">
                                <i className="ti ti-history me-3" style={{fontSize: '1.5rem'}}></i>
                                <div>
                                    <Alert.Heading className="mb-1">Página en Desarrollo</Alert.Heading>
                                    <p className="mb-0">
                                        <strong>Página para ver el historial completo de servicios de un vehículo.</strong> 
                                        Aquí podrás revisar todos los trabajos realizados, fechas, costos, 
                                        y el estado de cada servicio del vehículo seleccionado.
                                    </p>
                                </div>
                            </Alert>

                            {/* Tabla de ejemplo con datos dummy */}
                            <div className="mb-4">
                                <h6 className="text-primary mb-3">
                                    <i className="ti ti-list me-2"></i>
                                    Vista Previa del Historial (Datos de Ejemplo)
                                </h6>
                                <div className="table-responsive">
                                    <Table striped hover>
                                        <thead>
                                            <tr>
                                                <th>Fecha</th>
                                                <th>Servicio</th>
                                                <th>Descripción</th>
                                                <th>Costo</th>
                                                <th>Estado</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {dummyServices.map((service, index) => (
                                                <tr key={service.id}>
                                                    <td className="text-muted">{formatDate(service.date)}</td>
                                                    <td>
                                                        <strong>{service.service}</strong>
                                                    </td>
                                                    <td className="small">{service.description}</td>
                                                    <td>
                                                        <span className="fw-bold text-success">
                                                            {formatCurrency(service.cost)}
                                                        </span>
                                                    </td>
                                                    <td>{getStatusBadge(service.status)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </Table>
                                </div>
                            </div>
                            
                            <div className="text-center py-4">
                                <i className="ti ti-clipboard-list text-muted" style={{fontSize: '3rem'}}></i>
                                <h5 className="mt-3 text-muted">Funcionalidad Completa Próximamente</h5>
                                <p className="text-muted">
                                    La vista completa incluirá filtros por fecha, exportación de reportes,
                                    <br />
                                    y gestión detallada de cada servicio realizado.
                                </p>
                                <div className="mt-4">
                                    <Link href={`/dashboard/clientes/${clientId}/vehiculos/${vehicleId}/servicio/nuevo`} className="btn btn-success me-2">
                                        <i className="ti ti-plus me-1"></i>
                                        Agregar Nuevo Servicio
                                    </Link>
                                    <Link href={`/dashboard/clientes/${clientId}/vehiculos`} className="btn btn-outline-primary">
                                        <i className="ti ti-arrow-left me-1"></i>
                                        Volver a Vehículos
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

export default VehicleHistory; 