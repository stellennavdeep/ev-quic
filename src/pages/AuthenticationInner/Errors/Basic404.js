import React from 'react';
import { Link, useHistory } from 'react-router-dom';
import { Col, Container, Row } from 'reactstrap';
import ParticlesAuth from "../ParticlesAuth";

// Import Images
// import logo from "../../../assets/images/logo.png";
import error404 from "../../../assets/images/buoy-icon.png";
import pageNotFound from '../../../assets/images/error404.png';
import LogoComponent from '../../../Components/Common/LogoComponent';
import useWindowDimension from '../../../Components/Hooks/useWindowDimension';

const Basic404 = () => {
    const history = useHistory();
    const dimesions = useWindowDimension();
    document.title = "404 Error | Vidhyutam";
    return (
        <React.Fragment>
            <div className="Page-not-found-custome-page">
                <ParticlesAuth>
                    <div className="auth-page-content" style={{height: dimesions.height - 60}}>
                        <Container>
                            <Row>
                                <Col lg={12}>
                                    <div className="text-center">
                                        <div className="logo-img">
                                            <LogoComponent image={false}/>
                                        </div>
                                        <div className="error404-img">
                                            <p className='error-text'>4<img src={error404} alt='404 error'></img>4</p>
                                            <h3 className="text-uppercase">SORRY, PAGE NOT FOUND</h3>
                                            {/* <Link to="#" onClick={() => { history.goBack() }} className="btn btn-success"><i className="mdi mdi-home me-1"></i>Back to Dashboard</Link> */}
                                            <Link to="#" onClick={() => { history.push('/') }} className="btn btn-success">Back to Dashboard</Link>
                                        </div>
                                        <div  className='Page-not-found-img'><img src={pageNotFound} alt='Page Not Found'></img></div>
                                    </div>
                                 
                                </Col>
                            </Row>
                        </Container>
                    </div>
                </ParticlesAuth>
            </div>
        </React.Fragment>
    );
};

export default Basic404;