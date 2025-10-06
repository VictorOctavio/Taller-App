import React from "react";
import BreadcrumbItem from "../../../Common/BreadcrumbItem";
import Card from "react-bootstrap/Card";
import CardBody from "react-bootstrap/CardBody";
import Col from "react-bootstrap/Col";
import Dropdown from "react-bootstrap/Dropdown";
import CardHeader from "react-bootstrap/CardHeader";
import Row from "react-bootstrap/Row";
import DropdownToggle from "react-bootstrap/DropdownToggle";
import DropdownMenu from "react-bootstrap/DropdownMenu";
import DropdownItem from "react-bootstrap/DropdownItem";
//import images
import avatar1 from '../../../assets/images/user/avatar-1.jpg';
import avatar3 from '../../../assets/images/user/avatar-3.jpg';
import avatar5 from '../../../assets/images/user/avatar-5.jpg';

import Link from "next/link";

const WidgetData = () => {
    return (
        <React.Fragment>
            <BreadcrumbItem mainTitle="Dashboard" subTitle="Datos de clientes" />
            <Row>
                <Col xl={12} md={6}>
                    <Card>
                        <CardHeader className="d-flex align-items-center justify-content-between py-3">
                            <h5 className="mb-0">Clientes</h5>
                            <div className="d-flex align-items-center gap-2">
                                <Link href="/dashboard/clientes" className="btn btn-primary btn-sm d-flex align-items-center gap-1">
                                    <i className="ti ti-users f-16"></i>
                                    <span className="d-none d-sm-inline">Gestionar Clientes</span>
                                </Link>
                                {/*<Dropdown>
                                    <DropdownToggle as="a" className="avtar avtar-s btn-link-secondary arrow-none" href="#!">
                                        <i className="ti ti-dots-vertical f-18"></i>
                                    </DropdownToggle>
                                    <DropdownMenu className="dropdown-menu-end">
                                        <DropdownItem href="#">Hoy</DropdownItem>
                                        <DropdownItem href="#">Semanal</DropdownItem>
                                        <DropdownItem href="#">Mensual</DropdownItem>
                                    </DropdownMenu>
                                </Dropdown>*/}
                            </div>
                        </CardHeader>
                        <ul className="list-group list-group-flush border-top-0">
                            <li className="list-group-item">
                                <div className="d-flex align-items-center">
                                    <div className="flex-shrink-0">
                                        <img src={avatar1.src} width={50} alt="user-image" className="user-avtar rounded wid-50 hie-50" />
                                    </div>
                                    <div className="flex-grow-1 mx-2">
                                        <h6 className="mb-1">David Jones</h6>
                                        <p className="mb-0">Project Leader</p>
                                    </div>
                                    <div className="flex-shrink-0">
                                        <p className="text-muted mb-0">5 min ago</p>
                                    </div>
                                </div>
                            </li>
                            <li className="list-group-item">
                                <div className="d-flex align-items-center">
                                    <div className="flex-shrink-0">
                                        <img src={avatar3.src} width={50} alt="user-image" className="user-avtar rounded wid-50 hie-50" />
                                    </div>
                                    <div className="flex-grow-1 mx-2">
                                        <h6 className="mb-1">Robert Smith</h6>
                                        <p className="mb-0">HR Manager</p>
                                    </div>
                                    <div className="flex-shrink-0">
                                        <p className="text-muted mb-0">Yesterday</p>
                                    </div>
                                </div>
                            </li>
                            <li className="list-group-item">
                                <div className="d-flex align-items-center">
                                    <div className="flex-shrink-0">
                                        <img src={avatar5.src} width={50} alt="user-image" className="user-avtar rounded wid-50 hie-50" />
                                    </div>
                                    <div className="flex-grow-1 mx-2">
                                        <h6 className="mb-1">John larry</h6>
                                        <p className="mb-0">Developer</p>
                                    </div>
                                    <div className="flex-shrink-0">
                                        <p className="text-muted mb-0">1 hour ago</p>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </Card>
                </Col>

            </Row>
        </React.Fragment>
    );
};



export default WidgetData;