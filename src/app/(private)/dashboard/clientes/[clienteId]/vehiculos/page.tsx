"use client";
import React, { useState } from "react";
import { useParams } from "next/navigation";
import BreadcrumbItem from "../../../../../../Common/BreadcrumbItem";
import Card from "react-bootstrap/Card";
import CardBody from "react-bootstrap/CardBody";
import CardHeader from "react-bootstrap/CardHeader";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";
import Alert from "react-bootstrap/Alert";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownToggle from "react-bootstrap/DropdownToggle";
import DropdownMenu from "react-bootstrap/DropdownMenu";
import DropdownItem from "react-bootstrap/DropdownItem";
import Link from "next/link";

// Dummy data with vehicles
const dummyClients = [
    {
        id: 1,
        firstName: "Juan Carlos",
        lastName: "Pérez",
        idNumber: "12345678",
        vehicles: [
            { id: 1, brand: "Toyota", model: "Corolla", year: 2020, licensePlate: "ABC-123", color: "Blanco", fuelType: "gasolina", mileage: 45000 },
            { id: 2, brand: "Honda", model: "Civic", year: 2018, licensePlate: "XYZ-789", color: "Negro", fuelType: "gasolina", mileage: 65000 }
        ]
    },
    {
        id: 2,
        firstName: "María Elena",
        lastName: "González",
        idNumber: "87654321",
        vehicles: [
            { id: 3, brand: "Ford", model: "Focus", year: 2019, licensePlate: "DEF-456", color: "Azul", fuelType: "gasolina", mileage: 55000 }
        ]
    },
    {
        id: 3,
        firstName: "Roberto",
        lastName: "Silva",
        idNumber: "11223344",
        vehicles: []
    },
    {
        id: 4,
        firstName: "Ana Sofía",
        lastName: "Martínez",
        idNumber: "44332211",
        vehicles: [
            { id: 4, brand: "Nissan", model: "Sentra", year: 2021, licensePlate: "GHI-789", color: "Rojo", fuelType: "gasolina", mileage: 25000 },
            { id: 5, brand: "Chevrolet", model: "Onix", year: 2022, licensePlate: "JKL-012", color: "Blanco", fuelType: "gasolina", mileage: 15000 },
            { id: 6, brand: "Volkswagen", model: "Gol", year: 2020, licensePlate: "MNO-345", color: "Gris", fuelType: "gasolina", mileage: 40000 }
        ]
    }
];

const ClientVehicles = () => {
    const params = useParams();
    const clientId = parseInt(params.clienteId as string);
    
    // Find client and their vehicles
    const clientData = dummyClients.find(c => c.id === clientId);
    const [vehicles, setVehicles] = useState(clientData?.vehicles || []);

    const deleteVehicle = (vehicleId: number) => {
        if (window.confirm("¿Estás seguro de que deseas eliminar este vehículo? Esta acción no se puede deshacer.")) {
            setVehicles(prev => prev.filter(vehicle => vehicle.id !== vehicleId));
            alert("Vehículo eliminado exitosamente.");
        }
    };

    const formatMileage = (km: number) => {
        return km.toLocaleString('es-ES') + ' km';
    };

    const getFuelIcon = (type: string) => {
        switch(type) {
            case 'gasolina': return '⛽';
            case 'diesel': return '🛢️';
            case 'gas': return '🔥';
            case 'hibrido': return '🔋';
            case 'electrico': return '⚡';
            default: return '⛽';
        }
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

    return (
        <React.Fragment>
            <BreadcrumbItem 
                mainTitle="Dashboard" 
                subTitle="Vehículos del Cliente" 
            />
            
            <Row>
                <Col xl={12}>
                    <Card>
                        <CardHeader>
                            <div className="d-flex align-items-center justify-content-between">
                                <div>
                                    <h5 className="mb-0">Vehículos de {clientData.firstName} {clientData.lastName}</h5>
                                    <p className="text-muted mb-0">
                                        CI: {clientData.idNumber} • Total de vehículos: <strong>{vehicles.length}</strong>
                                    </p>
                                </div>
                                <div className="d-flex gap-2">
                                    <Link href="/dashboard/clientes" className="btn btn-outline-secondary btn-sm">
                                        <i className="ti ti-users me-1"></i>
                                        Lista Clientes
                                    </Link>
                                    <Link href={`/dashboard/clientes/${clientId}/vehiculos/agregar`} className="btn btn-primary btn-sm">
                                        <i className="ti ti-plus me-1"></i>
                                        Agregar Vehículo
                                    </Link>
                                </div>
                            </div>
                        </CardHeader>
                        <CardBody>
                            {vehicles.length === 0 ? (
                                <div className="text-center py-5">
                                    <i className="ti ti-car-off text-muted" style={{fontSize: '4rem'}}></i>
                                    <h5 className="mt-3 text-muted">Sin vehículos registrados</h5>
                                    <p className="text-muted">
                                        Este cliente no tiene vehículos registrados aún.
                                    </p>
                                    <Link href={`/dashboard/clientes/${clientId}/vehiculos/agregar`} className="btn btn-primary">
                                        <i className="ti ti-plus me-1"></i>
                                        Agregar Primer Vehículo
                                    </Link>
                                </div>
                            ) : (
                                <div className="table-responsive">
                                    <Table striped hover>
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>Vehículo</th>
                                                <th>Placa</th>
                                                <th>Color</th>
                                                <th>Combustible</th>
                                                <th>Kilometraje</th>
                                                <th className="text-center">Acciones</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {vehicles.map((vehicle, index) => (
                                                <tr key={vehicle.id}>
                                                    <td>{index + 1}</td>
                                                    <td>
                                                        <div>
                                                            <strong>{vehicle.brand} {vehicle.model}</strong>
                                                            <div className="small text-muted">Año {vehicle.year}</div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <Badge bg="dark" className="font-monospace">
                                                            {vehicle.licensePlate}
                                                        </Badge>
                                                    </td>
                                                    <td>
                                                        <span className="small">{vehicle.color || 'No especificado'}</span>
                                                    </td>
                                                    <td>
                                                        <div className="d-flex align-items-center gap-1">
                                                            <span>{getFuelIcon(vehicle.fuelType)}</span>
                                                            <span className="small text-capitalize">{vehicle.fuelType}</span>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <span className="small text-muted">
                                                            {vehicle.mileage ? formatMileage(vehicle.mileage) : 'No registrado'}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <div className="d-flex justify-content-center gap-1">
                                                            {/* Botón Ver Historial */}
                                                            <Link 
                                                                href={`/scanner/historial/${vehicle.licensePlate}`}
                                                                className="btn btn-sm btn-outline-info"
                                                                title="Ver historial de scanner"
                                                            >
                                                                <i className="ti ti-history"></i>
                                                            </Link>
                                                            
                                                            {/* Botón Scanner */}
                                                            <Link 
                                                                href={`/scanner/${vehicle.licensePlate}`}
                                                                className="btn btn-sm btn-outline-success"
                                                                title="Escanear vehículo"
                                                            >
                                                                <i className="ti ti-scan"></i>
                                                            </Link>
                                                            
                                                            {/* Botón Nuevo Servicio */}
                                                            {/*<Link 
                                                                href={`/dashboard/clientes/${clientId}/vehiculos/${vehicle.id}/servicio/nuevo`}
                                                                className="btn btn-sm btn-outline-success"
                                                                title="Nuevo servicio"
                                                            >
                                                                <i className="ti ti-tool"></i>
                                                            </Link>*/}
                                                            
                                                            {/* Menú de opciones */}
                                                            <Dropdown>
                                                                <DropdownToggle 
                                                                    as="button"
                                                                    className="btn btn-sm btn-outline-secondary arrow-none"
                                                                    style={{border: '1px solid #dee2e6'}}
                                                                >
                                                                    <i className="ti ti-dots-vertical"></i>
                                                                </DropdownToggle>
                                                                <DropdownMenu>
                                                                    <DropdownItem 
                                                                        as={Link}
                                                                        href={`/dashboard/clientes/${clientId}/vehiculos/${vehicle.id}/editar`}
                                                                    >
                                                                        <i className="ti ti-edit me-2"></i>
                                                                        Editar
                                                                    </DropdownItem>
                                                                    <DropdownItem divider={true} />
                                                                    <DropdownItem 
                                                                        as="button"
                                                                        className="text-danger"
                                                                        onClick={() => deleteVehicle(vehicle.id)}
                                                                    >
                                                                        <i className="ti ti-trash me-2"></i>
                                                                        Eliminar
                                                                    </DropdownItem>
                                                                </DropdownMenu>
                                                            </Dropdown>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </Table>
                                </div>
                            )}
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </React.Fragment>
    );
};

export default ClientVehicles; 