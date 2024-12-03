import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Card, CardBody } from 'reactstrap'
import ContentLoader from '../../Components/Common/ContentLoader'

const LocationManagerDashboard = () => {
  const { stationDetails } = useSelector(state => state.DashboardProject)
  const { loader } = useSelector((state) => state.Toast);

  return (
    <>
      {loader ? <ContentLoader /> :
        stationDetails?.map((station) => {
          return (
            <>
              <Card className={station.status === 'Active' ? 'dashboardCard' : 'dashboardCard inactive'}>
                <CardBody>
                  <div className='cardDetails'>
                    <div className='stationInfoRow'>
                      <div className='stationInfoCol'>
                        <p className='mb-2 cardTitle'>{station.stationName}</p>
                        <p className="mb-0 text-muted">
                          {station.stationLocation}
                        </p>
                      </div>
                      <div className='stationInfoCol'>
                        <p className="mb-2 text-muted">
                          No. of Charging Sessions
                        </p>
                        <p className="mb-0">{station.sessionCount}</p>
                      </div>
                      <div className='stationInfoCol'>
                        <p className="mb-2 text-muted">
                          Energy Consumption
                        </p>
                        <p className="mb-0">{station.totalUnit} KW</p>
                      </div>
                      <div className='stationInfoCol'>
                        <div className={station.status === 'Active' ? 'statusBox green' : 'statusBox red'}>
                          <span className={station.status === 'Active' ? 'green' : 'red'}></span>
                          <p className='mb-0'>{station.status}</p>
                        </div>
                      </div>
                    </div>
                    <div className='stationConnectorInfoRow'>
                      {station?.connectors.map(({ iconUrl, connectorStatus, format, powerType, connectorType }, index) => {
                        return (
                          <>
                            <div className={connectorStatus === 'Active' ? 'connectorCard' : 'connectorCard inactive'}>
                              <div className='connectorCardTopRow'>
                                <div className='imgTextDiv'>
                                  <div className="imgDiv">
                                    <img src={process.env.REACT_APP_CLOUDINARY_URL + iconUrl} alt="" />
                                  </div>
                                  <p className='mb-0'>Connector {index + 1}</p>
                                </div>
                                <span className={connectorStatus === 'Active' ? 'green' : 'red'}>
                                  {connectorStatus === 'Active' ? 'Available' : 'Not Available'}
                                </span>
                              </div>
                              <div className='connectorCardBottomRow'>
                                <div className='connectorCardBottomCol'>
                                  <small className="mb-0 text-muted">Connector Type</small>
                                  <p className="mb-0">{connectorType}</p>
                                </div>
                                <div className='connectorCardBottomCol'>
                                  <small className="mb-0 text-muted">Power Type</small>
                                  <p className="mb-0">{powerType}</p>
                                </div>
                                <div className='connectorCardBottomCol'>
                                  <small className="mb-0 text-muted">Format</small>
                                  <p className="mb-0">{format}</p>
                                </div>
                              </div>
                            </div>
                          </>
                        )
                      })}
                    </div>
                  </div>
                </CardBody>
              </Card>
            </>
          )
        })
      }
    </>
  )
}

export default LocationManagerDashboard