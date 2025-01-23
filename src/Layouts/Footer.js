import React from 'react';
import { Link } from 'react-router-dom';
import { Col, Container, Row } from 'reactstrap';

const Footer = () => {
    return (
        <React.Fragment>
            <footer className="footer">
                <Container fluid>
                    <Row>
                        {/* <Col sm={6} className=''>
                          
                        </Col> */}
                        <Col>
                            <div className="text-sm-end d-none d-sm-block subText">
                                {new Date().getFullYear()} © EV QUIC <br />
                                Designed & Developed by <a href='https://www.stelleninfotech.com/' target={"_blank"} rel="noreferrer" >Stellen Infotech</a>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </footer>
        </React.Fragment>
    );
};

export default Footer;