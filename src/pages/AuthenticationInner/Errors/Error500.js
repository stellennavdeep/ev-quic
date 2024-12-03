import React from 'react';
import { Link,useHistory } from 'react-router-dom';
import { Col, Container, Row } from 'reactstrap';
import ParticlesAuth from "../ParticlesAuth";
import useWindowDimension from '../../../Components/Hooks/useWindowDimension';
import LogoComponent from '../../../Components/Common/LogoComponent';
import error404 from "../../../assets/images/buoy-icon.png";
import pageNotFound from '../../../assets/images/error404.png';
// Import Images
// import error500 from "../../../assets/images/error500.png";


const Error500 = () => {
    document.title = "500 Error | StellenEV";
    const dimesions = useWindowDimension();
    const history = useHistory();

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
                                            <p className='error-text'>5<img src={error404} alt='404 error'></img>0</p>
                                            <h3 className="text-uppercase">INTERNAL SERVER ERROR</h3>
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

export default Error500;