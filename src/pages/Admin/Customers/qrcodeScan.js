import React, { useEffect, useMemo, useState } from "react";
import { Button, Card, CardBody, CardHeader, Col, Container, Input, Modal, ModalBody, ModalHeader, Row, Label } from "reactstrap";
import useWindowDimension from "../../../Components/Hooks/useWindowDimension";
import { isAndroid, isIOS } from 'react-device-detect';
import { useHistory, useLocation, useParams } from "react-router-dom";

const Customers = () => {
  document.title = "QR Code | StellenEV";

  const dimensions = useWindowDimension();
  const [headerHeight, setHeaderHeight] = useState(0);
  const [footerHeight, setFooterHeight] = useState(0);
  const [tableTaskBar, setTableTaskBar] = useState(0);
  const [paginationDiv, setPaginationDiv] = useState(0);
  const [cardHeader, setCardHeaderHeight] = useState(0);


  const { param1, param2 } = useParams(); // Destructure parameters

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

  const handleRedirect = () => {
    // const androidDeepLink = `myapp://com.ucharge.app/screen=stationList&stationId=${param1}&connectorId=${param2}`;
    const androidDeepLink = `https://stellendeeplinkdemo.onelink.me/fLVf?af_xp=custom&pid=stellen_demo_deeplink&c=stellen_example&deep_link_value=stationdetailscreen&deep_link_sub1=openscreen&af_sub1=locationList&af_sub2=${param1}&af_sub3=${param2}`;
    const iosDeepLink = `https://stellendeeplinkdemo.onelink.me/fLVf?af_xp=custom&pid=stellen_demo_deeplink&c=stellen_example&deep_link_value=stationdetailscreen&deep_link_sub1=openscreen&af_sub1=locationList&af_sub2=${param1}&af_sub3=${param2}`;
    // const iosDeepLink = `myapp://com.ucharge.app/screen=stationList&stationId=${param1}&connectorId=${param2}`;
    const androidStoreUrl = "https://play.google.com/store/apps/details?id=com.uchargeapp.beta";
    const iosStoreUrl = "https://apps.apple.com/us/app/ucharge/id6670189559?mt=12";

    const deepLink = isAndroid ? androidDeepLink : isIOS ? iosDeepLink : null;
    const storeUrl = isAndroid ? androidStoreUrl : isIOS ? iosStoreUrl : null;

    if (!deepLink || !storeUrl) {
      alert("Platform not supported!");
      return;
    }

    // Track if the app was successfully opened
    let appOpened = false;

    // Event listener to detect if the user navigated away from the page
    const visibilityChangeHandler = () => {
      if (document.visibilityState === "hidden") {
        appOpened = true; // Assume app was opened if the page became hidden
      }
    };
    document.addEventListener("visibilitychange", visibilityChangeHandler);

    // Attempt to open the app using the deep link
    window.location.href = deepLink;

    // Fallback to the store after a timeout if the app doesn't open
    setTimeout(() => {
      document.removeEventListener("visibilitychange", visibilityChangeHandler); // Clean up

      if (!appOpened) {
        // If the app wasn't opened, redirect to the store
        window.location.href = storeUrl;
      }
    }, 1500); // Adjust timeout based on testing
  };


  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <div className="customerPage">
            <Row>
              <Col lg={12}>
                <p>This Page will be redirect in App after click Button</p>

                <Button className="custombtn" onClick={handleRedirect}>
                  Open App
                </Button>
              </Col>
            </Row>
          </div>
        </Container>
      </div>



    </React.Fragment>
  );
};

export default Customers;
