import React, { useEffect, useMemo, useState } from "react";
import { useHistory } from "react-router-dom";
import { Button, Card, CardBody, CardHeader, Col, Container, Input, Modal, ModalBody, ModalHeader, Row, Label } from "reactstrap";
import DeleteModal from "../../../Components/Common/DeleteModal";

//import Components
import DisableModal from "../../../Components/Common/DisableModal";
import { useDispatch, useSelector } from "react-redux";
import { allCustomersList, emailSent, downloadInvoice, downloadEmailInvoice, allCustomersListFailure, showToast, allBusinessList, getStatConnector, allLocation, listAllStation } from "../../../store/actions";

import TableContainer from "../../../Components/Common/TableContainer";
import useWindowDimension from "../../../Components/Hooks/useWindowDimension";
import ContentLoader from "../../../Components/Common/ContentLoader";
import ReactInputMask from 'react-input-mask';
import CustomDropdown from '../../../Components/Common/CustomDropdown';
import { getValueFromObject, getUserRole } from '../../../helpers/helper.service';
import { decryptResponseData } from '../../../helpers/encryptDecrypt'
import moment from "moment";

const Customers = () => {
  document.title = "Customers | StellenEV";
  const history = useHistory();
  const dispatch = useDispatch();
  const { loading, list, error } = useSelector((state) => state?.customer);
  let { result } = list;
  result = result ? result : [];
  const userRole = JSON.parse(localStorage.getItem("users"))?.userRole || ''

  const { invoiceData, sentEmail, loading1 } = useSelector((state) => ({
    invoiceData: state?.customer?.invoiceData,
    sentEmail: state?.customer?.sentEmail,
    loading1: state.Toast.loader
  }));

  const dimensions = useWindowDimension();
  const [filteredTable, setfilteredTable] = useState([]);
  const [deleteModal, setDeleteModal] = useState(false);
  const [disabledModal, setDisabledModal] = useState(false);
  const [filterModal, setFilterModal] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [footerHeight, setFooterHeight] = useState(0);
  const [tableTaskBar, setTableTaskBar] = useState(0);
  const [paginationDiv, setPaginationDiv] = useState(0);
  const [cardHeader, setCardHeaderHeight] = useState(0);
  const [customerFilterModel, setCustomerFilterModel] = useState(false);
  const [emailFilter, setEmailFilter] = useState('');
  const [phoneFilter, setPhoneFilter] = useState('');
  const [activeInactiveFilter, setActiveInactiveFilter] = useState('');
  const [nameFilter, setNameFilter] = useState('');
  const [RFIDFilter, seRFIDFilter] = useState('');
  const [totalRevenue, setTotalRevenue] = useState(0)
  const statusData = [{ id: '1', value: 'Active' }, { id: '2', value: 'Inactive' }]



  const [getBusId, setGetBusId] = useState('');

  const [getLocId, setGetLocId] = useState('');
  const [getStaId, setGetStaId] = useState('');
  const [getConId, setGetConId] = useState('');

  const [businessName, setBusinessName] = useState([]);
  const [filterbusinessId, setFilterbusinessId] = useState('');

  const [filterlocationId, setFilterlocationId] = useState('');
  const [filterstationId, setFilterstationId] = useState('');
  const [filterConnectorId, setFilterconnectorId] = useState('');

  const [buttonFilter, setButtonFilter] = useState(false)
  const [statusDataselect, setStatusDataselect] = useState('');
  const [locationListDAta, setLocationListDAta] = useState([]);
  const [stationListDAta, setStationListDAta] = useState([]);
  const [connectorListDAta, setConnectorListDAta] = useState([]);
  const [isFilterApplied, setisFilterApplied] = useState(false)


  const { businessList, locationList, stationDetail, getStationConnector } = useSelector((state) => ({
    businessList: state?.businessList?.allBusinessList.filter(row => row.bIsVerify === 1).map(row => ({
      ...row,
      businessName: decryptResponseData(row.businessName),
    })),
    stationDetail: state?.ManageStations?.listAllStation,
    locationList: state?.locationsList?.allLocationList.map(row => ({
      ...row,
      locationName: decryptResponseData(row.locationName),
    })),
    getStationConnector: state?.ManageStations?.getStationConn?.data,


  }));


  useEffect(() => {
    if (Object.keys(invoiceData).length > 0) {
      window.open(invoiceData?.short_url, "_blank");
    }
  }, [invoiceData])

  useEffect(() => {
    if (sentEmail) {
      dispatch(
        showToast({
          message: "Invoice send in Email Successfully!",
          type: "success",
        })
      );
      dispatch(emailSent({}));
    }
  }, [sentEmail])


  useEffect(() => {
    // if (userRole === 'SuperAdmin') {
    //   dispatch(allCustomersList('?id='));
    // } else {
    //   console.log('HEREEE')
    //   dispatch(allCustomersListFailure())
    // }
    dispatch(allCustomersList('?id='));
  }, [userRole]);

  useEffect(() => {
    dispatch(allBusinessList('?id='));
    // 
  }, []);


  useEffect(() => {
    if (businessList.length > 0) {
      const numOfLoca = businessList?.map((e, i) => e.nLocations).reduce((Acc, e) => Acc + e, 0);

      const numOfStat = businessList?.map((e, i) => e.nStations).reduce((Acc, e) => Acc + e, 0);
    }
  }, [businessList])
  useEffect(() => {
    const setLocationFilter = () => {
      const TempList = locationList?.map((eve, ind) => {
        return {
          id: `${ind + 1}`,
          value: eve.locationName,
          LocationID: eve.locationId
        }
      })
      return TempList;
    }
    const LocationT = setLocationFilter()
    setLocationListDAta(LocationT);

  }, [locationList]);


  useEffect(() => {
    const setStationFilter = () => {
      const TempList = stationDetail?.map((eve, ind) => {

        return {
          id: `${ind + 1}`,
          value: eve.stationName,
          StationId: eve.stationId
        }
      })
      return TempList;
    }
    const LocationT = setStationFilter()
    setStationListDAta(LocationT);

  }, [stationDetail]);

  useEffect(() => {
    const setConnectorFilter = () => {
      const TempList = getStationConnector?.map((eve, ind) => {

        return {
          id: `${ind + 1}`,
          value: '#' + eve.connectorNumber,
          connectorId: eve.connectorId
        }
      })
      return TempList;
    }
    const ConnectorT = setConnectorFilter()
    setConnectorListDAta(ConnectorT);

  }, [getStationConnector]);



  useEffect(() => {
    setHeaderHeight(
      document.getElementsByClassName("navbar-header")[0]?.offsetHeight
    );
    setFooterHeight(document.getElementsByClassName("footer")[0]?.offsetHeight);
    setTableTaskBar(
      document.getElementsByClassName("tableTaskBar")[0]?.offsetHeight
    );
    setPaginationDiv(
      document.getElementsByClassName("paginationDiv")[0]?.offsetHeight
    );
    setCardHeaderHeight(
      document.getElementsByClassName("cardHeader")[0]?.offsetHeight
    );
  }, []);
  const handleResize = () => {
    setHeaderHeight(
      document.getElementsByClassName("navbar-header")[0]?.offsetHeight
    );
    setFooterHeight(document.getElementsByClassName("footer")[0]?.offsetHeight);
    setTableTaskBar(
      document.getElementsByClassName("tableTaskBar")[0]?.offsetHeight
    );
    setPaginationDiv(
      document.getElementsByClassName("paginationDiv")[0]?.offsetHeight
    );
    setCardHeaderHeight(
      document.getElementsByClassName("cardHeader")[0]?.offsetHeight
    );
  };
  useEffect(() => {
    window.addEventListener("resize", handleResize);
  }, []);
  const handleDeleteContact = () => {
    dispatch(
      showToast({
        message: "record has been deleted successfully.",
        type: "success",
      })
    );
    setDeleteModal(false);
  };
  const handleDisableContact = () => {
    dispatch(
      showToast({
        message: "business has been disabled successfully.",
        type: "success",
      })
    );
    setDisabledModal(false);
  };
  const setBusiness = () => {
    const businessName = businessList.map((eve, ind) => {
      return {
        id: `${ind + 1}`,
        value: eve.businessName,
        BusinessID: eve.businessId
      }
    })
    // return tempArray.concat(businessName);
    return businessName;
  }

  useEffect(() => {
    if (businessList?.length > 0) {
      const BusinessNameT = setBusiness();
      setBusinessName([...BusinessNameT]);
    }
  }, [businessList]);


  const bussinessSelectData = result
    ?.filter((item, index, self) => {
      // Return true if the item's index is the first occurrence of the id
      return (
        index === self.findIndex((obj) => obj.businessId === item.businessId)
      );
    })
    ?.map((i) => {
      return { id: i.businessId, value: i.businessName };
    });
  bussinessSelectData?.unshift({ id: 0, value: "All" });

  const locationData = result
    ?.filter((item, index, self) => {
      return (
        index === self.findIndex((obj) => obj.locationId === item.locationId)
      );
    })
    ?.map((i) => {
      return { id: i.locationId, value: i.locationName };
    });

  locationData?.unshift({ id: 0, value: "All" });

  const stationData = result
    ?.filter((item, index, self) => {
      return (
        index === self.findIndex((obj) => obj.stationId === item.stationId)
      );
    })
    ?.map((i) => {
      return { id: i.stationId, value: i.stationName };
    });

  stationData?.unshift({ id: 0, value: "All" });
  const connectorData = result
    ?.filter((item, index, self) => {
      return (
        index === self.findIndex((obj) => obj.connectorId === item.connectorId)
      );
    })
    ?.map((i) => {
      return {
        id: i.connectorId,
        value: `Connector${i.connectorNumber}(${decryptResponseData(i.connectorType)})`,
      };
    });

  connectorData?.unshift({ id: 0, value: "All" });


  useEffect(() => {
    if (list && list.totalRevenue !== undefined) {
      setTotalRevenue(list.totalRevenue);
    }
  }, [list.totalRevenue]);
  const columns1 = useMemo(
    () => [
      // {
      //   Header: "Customer",
      //   accessor: d => `${d.fullName}`,
      //   filterable: true,
      //   show: true,
      //   Cell: (customerData) => {
      //     // Check if customerData.row.original exists and has a fullName
      //     const originalData = customerData.row.original;
      //     const fullName = getValueFromObject('fullName', originalData, '');

      //     return (
      //       <div className='managerBox'>
      //         {originalData && fullName ? (
      //           <>
      //             <p className='name wordBreakAll textOverflow'>
      //               {decryptResponseData(fullName.split(' ')[0]) + ' ' +
      //                 decryptResponseData(fullName.split(' ')[1] || '')}
      //             </p>
      //             <p className='number'>
      //               {originalData.contactNumber ? `+${originalData.countryCode} ${originalData.contactNumber}` : ''}
      //             </p>
      //           </>
      //         ) : (
      //           <p className='name wordBreakAll textOverflow'></p>
      //         )}
      //       </div>
      //     );
      //   },
      // },

      {
        Header: "Customer Details",
        accessor: d => `${d.email} ${d.RFID}`,
        filterable: true,
        show: true,
        Cell: (customerData) => {
          const originalData = customerData.row.original;
          const fullName = getValueFromObject('fullName', originalData, '');

          return <div className='managerBox'>
            <p className='name wordBreakAll textOverflow'>
              {decryptResponseData(fullName.split(' ')[0]) + ' ' +
                decryptResponseData(fullName.split(' ')[1] || '')}
            </p>
            <p className='number'>
              {originalData.contactNumber ? `+${originalData.countryCode} ${originalData.contactNumber}` : ''}
            </p>
            <p className=' name wordBreakAll textOverflow'>{decryptResponseData(getValueFromObject('email', customerData.row.original, ''))}</p>
            <p className='email textOverflow wordBreakAll'>{getValueFromObject('RFID', customerData.row.original, '')}</p>


          </div>
        },
      },
      {
        Header: (
          <div className="customHeader">
            <span className="txt1">Business</span>
            <span className="txt1">Location </span>
          </div>
        ),
        accessor: "businessName",
        filterable: true,
        show: true,
        Cell: (details) => {
          return <div className='managerBox'>
            <p className="text textOverflow">{decryptResponseData(details.row.original.businessName)}</p>
            <p className="text textOverflow">{decryptResponseData(details.row.original.locationName)}</p>
          </div>

        },
      },
      {
        Header: (
          <div className="customHeader">
            <span className="txt1">Station</span>
            <span className="txt1">Connector </span>
          </div>
        ),
        accessor: "stationName",
        filterable: true,
        show: true,
        Cell: (details) => {
          return <div className='managerBox'>
            <p className="text textOverflow">{details.row.original.stationName}</p>
            <p className="text textOverflow">
              {`#${details.row?.original?.connectorNumber}(${decryptResponseData(details.row?.original?.connectorType)})`}
            </p>
          </div>

        },
      },
      // {
      //   Header: "Station",
      //   accessor: "stationName",
      //   filterable: true,
      //   show: true,
      //   Cell: (cell) => {
      //     return <p className="text textOverflow">{cell?.value}</p>;
      //   },
      // },
      // {
      //   Header: "Connector",
      //   //   accessor: "connector",
      //   filterable: true,
      //   disableSortBy: true,
      //   show: true,
      //   Cell: ({ row }) => {
      //     return (
      //       <p className="text textOverflow">
      //         {`Connector${row?.original?.connectorNumber}(${decryptResponseData(row?.original?.connectorType)})`}
      //       </p>
      //     );
      //   },
      // },
      {
        Header: "Energy (In kWh)",
        accessor: "unit",
        filterable: true,
        disableSortBy: true,
        show: true,
        Cell: (cell) => {
          return (
            <p className="text textOverflow">
              {cell?.value / 1000}
            </p>
          );
        },
      },
      {
        Header: (
          <div className="customHeader">
            <span className="txt1">Earning</span>
            <p className="text2 textOverflow">
              <span className="">AED </span>
              {totalRevenue !== undefined ? totalRevenue : 0}
            </p>
          </div>
        ),
        accessor: "amount",
        filterable: true,
        disableSortBy: true,
        show: true,
        Cell: (cell) => {
          return (
            <p className="text textOverflow">
              {/* &#8377; {cell?.value ? cell?.value : 0} */}
              AED {cell?.value ? cell?.value : 0}
            </p>
          );
        },
      },
      {
        Header: (
          <div className="customHeader">
            <span className="txt1">Charging Time</span>
          </div>
        ),
        accessor: "timeDifference",
        filterable: true,
        show: true,
        Cell: (details) => {
          const startTime = details.row.original.startTime;
          const endTime = details.row.original.endTime;

          // Convert to moment objects
          const startMoment = moment(startTime);
          const endMoment = moment(endTime);

          // Add 5 hours and 30 minutes to the start time
          const adjustedStartMoment = startMoment.add(5, 'hours').add(30, 'minutes');

          // Format adjusted start time
          const formattedStartTime = adjustedStartMoment.format('HH:mm:ss');
          const formattedEndTime = endMoment.format('HH:mm:ss');

          // Calculate duration
          const duration = moment.utc(moment(endMoment).diff(adjustedStartMoment)).format('HH:mm:ss');


          return <div className='managerBox'>

            <p className="text textOverflow">{formattedStartTime}</p>
            <p className="text textOverflow">{formattedEndTime}</p>
            <p className="text textOverflow">{duration ? duration : "00:00:00"}</p>
          </div>
        },
      },
      // {
      //   Header: "Charging Duration",
      //   accessor: "timeDifference",
      //   filterable: true,
      //   disableSortBy: true,
      //   show: true,
      //   Cell: (cell) => {
      //     return (
      //       <p className="text textOverflow">
      //         {cell?.value ? cell?.value : "00:00:00"}
      //       </p>
      //     );
      //   },
      // },

      {
        Header: "Action",
        filterable: true,
        disableSortBy: true,
        show: true,
        Cell: (cell) => {
          return (
            <><p
              style={{ margin: 0, cursor: 'pointer', color: '#5C8ADC', textDecoration: 'underline', fontSize: '12px' }}
              onClick={(e) => {
                console.log(cell.row.original, 'original')
                e.stopPropagation();
                dispatch(downloadInvoice(`?paymentId=pi_3QSGUW00OGZ0wb4P046S4GsO`));
              }}
            >
              Download
            </p>

              <p
                style={{ margin: 0, cursor: 'pointer', color: '#5C8ADC', textDecoration: 'underline', fontSize: '12px' }}
                onClick={(e) => {
                  e.stopPropagation();

                  dispatch(downloadEmailInvoice(`?invoiceId=inv_NgGNQmAtLg3B0L&email=${decryptResponseData(cell.row.original.email)}`));

                }}
              >
                Send Email
              </p></>

          );
        },
      },
    ],
    [history, totalRevenue]
  );

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <div className="customerPage">
            <Row>
              <Col lg={12}>
                <Card className="mb-0">
                  <CardHeader className="cardHeader">
                    <p className="headerTxt">Customer Management</p>
                  </CardHeader>
                  {loading ? (
                    <ContentLoader />
                  ) : (
                    <CardBody>
                      <div
                        className={
                          filteredTable?.length > 0 && result?.length > 0
                            ? "table-content"
                            : "table-content disablePointer"
                        }
                      >
                        <TableContainer

                          columns={columns1?.filter((a) => a.show)}
                          data={result}
                          isGlobalFilter={true}
                          customFilterButton={buttonFilter}
                          customPageSize={16}
                          setfilteredTable={setfilteredTable}
                          searchPlaceholder="Search by customer, station, business and location name"
                          divClass="table-responsive mb-1 customerTable"
                          tableClass="align-middle table-nowrap"
                          theadClass="table-light text-muted"
                          addButtonTitle="Add Business"
                          maxHeight={
                            dimensions.height -
                            headerHeight -
                            footerHeight -
                            tableTaskBar -
                            paginationDiv -
                            cardHeader -
                            96
                          }
                          customFilter={true}
                          allFilter={true}
                          onClickCustomFilter={() => {
                            setCustomerFilterModel(true);
                          }}
                          handleViewDetailClick={() => { }}

                          noData={result?.length > 0 ? false : true}
                          noDataImage={
                            "https://res.cloudinary.com/djyl1goby/image/upload/v1672224362/Lubi/WebApp/Static-images/noCustomerfound.svg"
                          }
                          noDataTitle={"No Customers Found!"}
                        />
                      </div>
                    </CardBody>
                  )}
                </Card>
              </Col>
            </Row>
          </div>
        </Container>
      </div>

      <DeleteModal
        show={deleteModal}
        onDeleteClick={handleDeleteContact}
        onCloseClick={() => setDeleteModal(false)}
      />
      <DisableModal
        show={disabledModal}
        title="Are you sure?"
        subtitle="Are you sure you want to disable this business?"
        btnActionText="Yes, Disable it!"
        btncancelText="Cancel"
        onActionClick={handleDisableContact}
        onCloseClick={() => setDisabledModal(false)}
      />




      <Modal className='tariffModal' isOpen={customerFilterModel}
        centered={true}>
        <ModalHeader>
          <p>Filter</p>
          <i className='bx bx-x' onClick={() => {
            setCustomerFilterModel(false)
          }} />
        </ModalHeader>
        <ModalBody className="">
          <div className='qrMain'>
            <div className='fleet-filter-view'>

              <Row style={{ marginTop: '15px' }}>
                <Col lg={6}>
                  <div className="lg-6" >
                    <Label>Business</Label>
                    <CustomDropdown
                      className='allDropdowns'
                      moreValue={true}
                      dropDownItems={businessName}
                      defaultValue={getBusId}
                      placeholder={'Choose Business'}
                      selectedValue={getBusId}
                      showSecondVal={false}
                      onSelect={evt => {
                        setGetBusId(evt.value)
                        setFilterbusinessId(evt.BusinessID)
                        dispatch(allLocation(`?id=${evt?.BusinessID}`));
                        setGetConId('')
                        setGetLocId('')
                        setGetStaId('')
                      }}
                    />
                  </div>
                </Col>

                <Col lg={6}>
                  <div className="lg-6" >
                    <Label>Location</Label>
                    <CustomDropdown
                      className='allDropdowns'
                      moreValue={true}
                      dropDownItems={locationListDAta}
                      defaultValue={getLocId}
                      placeholder={'Choose Location'}
                      selectedValue={getLocId}
                      showSecondVal={false}
                      onSelect={evt => {
                        setGetLocId(evt.value);
                        setFilterlocationId(evt.LocationID)

                        dispatch(listAllStation(`?locationId=${evt.LocationID}`));
                        setGetStaId('')

                        // // getUserRole() !== 'LM' && setSelectedGroup1(evt);
                        // setSelectedGroup1(evt);
                        // addStationForm.handleChange('location')(evt.value)
                        // setStaReadOnly(true);
                      }}
                    />
                  </div>
                </Col>
              </Row>
              <></>
              <Row style={{ marginTop: '15px' }}>


                <Col lg={6}>
                  <div className="lg-6" >
                    <Label>Station</Label>
                    <CustomDropdown
                      className='allDropdowns'
                      moreValue={true}
                      dropDownItems={stationListDAta}
                      defaultValue={getStaId}
                      placeholder={'Choose Station'}
                      selectedValue={getStaId}
                      showSecondVal={false}
                      onSelect={evt => {
                        setFilterstationId(evt.StationId)
                        setGetStaId(evt.value);
                        dispatch(getStatConnector(evt.StationId));


                      }}
                    />
                  </div>
                </Col>

                <Col lg={6}>
                  <div className="lg-6" >
                    <Label>Connector</Label>
                    <CustomDropdown
                      className='allDropdowns'
                      moreValue={true}
                      dropDownItems={connectorListDAta}
                      defaultValue={getConId}
                      placeholder={'Choose Connector'}
                      selectedValue={getConId}
                      showSecondVal={false}
                      onSelect={evt => {
                        setGetConId(evt.value)
                        setFilterconnectorId(evt.connectorId)

                      }}
                    />
                  </div>
                </Col>


              </Row>

              <></>

            </div>
          </div>
          <div className="assignMain">
            <div className="hstack gap-2  mt-2 justify-content-end">
              <Button
                onClick={() => {

                  setButtonFilter(false)
                  setGetLocId('')
                  setLocationListDAta([])
                  setStationListDAta([])
                  setConnectorListDAta([])
                  setGetBusId('')
                  setGetStaId('')
                  setGetConId('')
                  setFilterbusinessId('')
                  setFilterlocationId('')
                  setFilterstationId('')
                  setFilterconnectorId('')
                  setStatusDataselect('')
                  setCustomerFilterModel(false)
                  setisFilterApplied(false);
                  dispatch(allCustomersList('?id='));

                }}
              >
                Clear
              </Button>
              <Button
                color={(filterlocationId === '' && filterbusinessId == '' && filterstationId === '' && filterConnectorId === '' && statusDataselect === '') ? 'secondary' : 'success'}
                type="submit"
                disabled={filterlocationId === '' && filterbusinessId == '' && filterstationId === '' && filterConnectorId === '' && statusDataselect === ''}
                onClick={() => {
                  setButtonFilter(true)
                  let queryParams = '?';
                  const params = [];
                  if (filterbusinessId) {
                    params.push(`businessId=${filterbusinessId}`);
                  }
                  if (filterlocationId) {
                    params.push(`locationId=${filterlocationId}`);
                  }
                  if (filterstationId) {
                    params.push(`stationId=${filterstationId}`);
                  }
                  if (filterConnectorId) {
                    params.push(`connectorId=${filterConnectorId}`);
                  }
                  setisFilterApplied(true);

                  queryParams += params.join('&');
                  dispatch(allCustomersList(queryParams));
                  setCustomerFilterModel(false)
                }}
              >
                Apply
              </Button>
            </div>
          </div>
        </ModalBody>
      </Modal>



    </React.Fragment>
  );
};

export default Customers;
