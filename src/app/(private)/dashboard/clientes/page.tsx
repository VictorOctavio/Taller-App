"use client";
import React, { useState } from "react";
import BreadcrumbItem from "../../../../Common/BreadcrumbItem";
import Card from "react-bootstrap/Card";
import CardBody from "react-bootstrap/CardBody";
import CardHeader from "react-bootstrap/CardHeader";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownToggle from "react-bootstrap/DropdownToggle";
import DropdownMenu from "react-bootstrap/DropdownMenu";
import DropdownItem from "react-bootstrap/DropdownItem";
import Link from "next/link";
// Import client avatars
import avatar1 from '../../../../assets/images/user/avatar-1.jpg';
import avatar2 from '../../../../assets/images/user/avatar-2.jpg';
import avatar3 from '../../../../assets/images/user/avatar-3.jpg';
import avatar4 from '../../../../assets/images/user/avatar-4.jpg';

// Dummy data
const dummyClients = [
    {
        id: 1,
        firstName: "Juan Carlos",
        lastName: "Pérez",
        idNumber: "12345678",
        phone: "+595 981 123456",
        email: "juan.perez@email.com",
        avatar: avatar1,
        vehicles: [
            { id: 1, brand: "Toyota", model: "Corolla", year: 2020, licensePlate: "ABC-123" },
            { id: 2, brand: "Honda", model: "Civic", year: 2018, licensePlate: "XYZ-789" }
        ],
        registrationDate: "2024-01-15"
    },
    {
        id: 2,
        firstName: "María Elena",
        lastName: "González",
        idNumber: "87654321",
        phone: "+595 982 654321",
        email: "maria.gonzalez@email.com",
        avatar: avatar2,
        vehicles: [
            { id: 3, brand: "Ford", model: "Focus", year: 2019, licensePlate: "DEF-456" }
        ],
        registrationDate: "2024-01-20"
    },
    {
        id: 3,
        firstName: "Roberto",
        lastName: "Silva",
        idNumber: "11223344",
        phone: "+595 983 789123",
        email: "",
        avatar: avatar3,
        vehicles: [],
        registrationDate: "2024-02-01"
    },
    {
        id: 4,
        firstName: "Ana Sofía",
        lastName: "Martínez",
        idNumber: "44332211",
        phone: "+595 984 456789",
        email: "ana.martinez@email.com",
        avatar: avatar4,
        vehicles: [
            { id: 4, brand: "Nissan", model: "Sentra", year: 2021, licensePlate: "GHI-789" },
            { id: 5, brand: "Chevrolet", model: "Onix", year: 2022, licensePlate: "JKL-012" },
            { id: 6, brand: "Volkswagen", model: "Gol", year: 2020, licensePlate: "MNO-345" }
        ],
        registrationDate: "2024-02-10"
    }
];

const ClientList = () => {
    const [clients, setClients] = useState(dummyClients);
    const [clientToDelete, setClientToDelete] = useState<number | null>(null);

    const deleteClient = (id: number) => {
        if (window.confirm("¿Estás seguro de que deseas eliminar este cliente? Esta acción no se puede deshacer.")) {
            setClients(prev => prev.filter(client => client.id !== id));
            alert("Cliente eliminado exitosamente.");
        }
    };

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    return (
        <React.Fragment>
            <BreadcrumbItem 
                mainTitle="Dashboard" 
                subTitle="Gestión de Clientes" 
            />
            
            <Row>
                <Col xl={12}>
                    <Card>
                        <CardHeader>
                            <div className="d-flex align-items-center justify-content-between">
                                <div>
                                    <h5 className="mb-0">Lista de Clientes</h5>
                                    <p className="text-muted mb-0">
                                        Total de clientes: <strong>{clients.length}</strong>
                                    </p>
                                </div>
                                <div className="d-flex gap-2">
                                    <Link href="/dashboard" className="btn btn-outline-secondary btn-sm">
                                        <i className="ti ti-arrow-left me-1"></i>
                                        Volver al Dashboard
                                    </Link>
                                    <Link href="/dashboard/clientes/agregar" className="btn btn-primary btn-sm">
                                        <i className="ti ti-plus me-1"></i>
                                        Agregar Cliente
                                    </Link>
                                </div>
                            </div>
                        </CardHeader>
                        <CardBody>
                            {clients.length === 0 ? (
                                <div className="text-center py-5">
                                    <i className="ti ti-users-off text-muted" style={{fontSize: '4rem'}}></i>
                                    <h5 className="mt-3 text-muted">No hay clientes registrados</h5>
                                    <p className="text-muted">Comienza agregando tu primer cliente.</p>
                                    <Link href="/dashboard/clientes/agregar" className="btn btn-primary">
                                        <i className="ti ti-plus me-1"></i>
                                        Agregar Primer Cliente
                                    </Link>
                                </div>
                            ) : (
                                <div className="table-responsive">
                                    <Table striped hover>
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>Cliente</th>
                                                <th>Cédula</th>
                                                <th>Contacto</th>
                                                <th>Vehículos</th>
                                                <th>Fecha Registro</th>
                                                <th className="text-center">Acciones</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {clients.map((client, index) => (
                                                <tr key={client.id}>
                                                    <td>{index + 1}</td>
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <div className="flex-shrink-0 me-3">
                                                                <img 
                                                                    src={client.avatar.src} 
                                                                    width={40} 
                                                                    height={40}
                                                                    alt={`${client.firstName} ${client.lastName}`} 
                                                                    className="rounded-circle"
                                                                    style={{objectFit: 'cover'}}
                                                                />
                                                            </div>
                                                            <div className="flex-grow-1">
                                                                <strong>{client.firstName} {client.lastName}</strong>
                                                                {/*client.email && (
                                                                    <div className="small text-muted">{client.email}</div>
                                                                )*/}
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>{client.idNumber}</td>
                                                    <td>
                                                        <span className="small">{client.phone}</span>
                                                    </td>
                                                    <td>
                                                        <div className="d-flex align-items-center gap-2">
                                                            <Badge 
                                                                bg={client.vehicles.length > 0 ? "success" : "secondary"}
                                                                className="px-2"
                                                            >
                                                                {client.vehicles.length} vehículo{client.vehicles.length !== 1 ? 's' : ''}
                                                            </Badge>
                                                            {client.vehicles.length > 0 && (
                                                                <div className="small text-muted">
                                                                    {client.vehicles.slice(0, 2).map(v => 
                                                                        `${v.brand} ${v.model}`
                                                                    ).join(', ')}
                                                                    {client.vehicles.length > 2 && ' ...'}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td className="small text-muted">
                                                        {formatDate(client.registrationDate)}
                                                    </td>
                                                    <td>
                                                        <div className="d-flex justify-content-center gap-1">
                                                            {/* Botón Ver Autos - Solo habilitado si tiene vehículos */}
                                                            <Link 
                                                                href={client.vehicles.length > 0 ? `/dashboard/clientes/${client.id}/vehiculos` : "#"}
                                                                className={`btn btn-sm ${
                                                                    client.vehicles.length > 0 
                                                                        ? "btn-outline-primary" 
                                                                        : "btn-outline-secondary disabled"
                                                                }`}
                                                                title={client.vehicles.length > 0 ? "Ver vehículos" : "Sin vehículos registrados"}
                                                                style={client.vehicles.length === 0 ? {pointerEvents: 'none'} : {}}
                                                            >
                                                                <i className="ti ti-car"></i>
                                                            </Link>
                                                            
                                                            {/* Botón Agregar Auto */}
                                                            <Link 
                                                                href={`/dashboard/clientes/${client.id}/vehiculos/agregar`}
                                                                className="btn btn-sm btn-outline-success"
                                                                title="Agregar vehículo"
                                                            >
                                                                <i className="ti ti-plus"></i>
                                                            </Link>
                                                            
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
                                                                        href={`/dashboard/clientes/${client.id}/editar`}
                                                                    >
                                                                        <i className="ti ti-edit me-2"></i>
                                                                        Editar
                                                                    </DropdownItem>
                                                                    <DropdownItem 
                                                                        as="button"
                                                                        className="text-danger"
                                                                        onClick={() => deleteClient(client.id)}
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

export default ClientList; 