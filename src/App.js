import React, { useEffect, useState } from 'react';
import socket from './socketConfig';
import { io } from 'socket.io-client';

// import socket from './socketConfig';

//import Scss
import './assets/scss/themes.scss';

//imoprt Route
import Route from './Routes';
import { useDispatch, useSelector } from 'react-redux';
import { firmwareStatusAll, listAllStation, listAllStationSuccess, socketCredentials, socketData, socketHeartData, logoutUser } from './store/actions';
import { loginSuccess } from './store/auth/login/actions'
import { useLocation } from 'react-router-dom';
// Import Firebase Configuration file
// import { initFirebaseBackend } from "./helpers/firebase_helper";

// Fake Backend 
import fakeBackend from "./helpers/AuthType/fakeBackend";
import { useHistory } from 'react-router-dom';
// import { useWebSocket } from 'react-use-wsocket/dist/lib/use-websocket';
// const URL_WEB_SOCKET = 'wss://stream.binance.com:9443/ws';
// const URL_WEB_SOCKET = 'wss:/103.189.173.151:8123';
// const URL_WEB_SOCKET = 'ws://113.20.17.179:4000/?token=123';
// const URL_WEB_SOCKET = 'ws://113.20.17.179:4000/';
// const URL_WEB_SOCKET = process.env.REACT_APP_SOCKETURL;

// const URL_WEB_SOCKET = 'ws://192.168.1.224:4000/';


// Activating fake backend
fakeBackend();

const request = {
  method: 'SUBSCRIBE',
  params: ['btcusdt@trade'],
  id: 1,
};


// const firebaseConfig = {
//   apiKey: process.env.REACT_APP_API_KEY,
//   authDomain: process.env.REACT_APP_AUTHDOMAIN,
//   databaseURL: process.env.REACT_APP_DATABASEURL,
//   projectId: process.env.REACT_APP_PROJECTID,
//   storageBucket: process.env.REACT_APP_STORAGEBUCKET,
//   messagingSenderId: process.env.REACT_APP_MESSAGINGSENDERID,
//   appId: process.env.REACT_APP_APPID,
//   measurementId: process.env.REACT_APP_MEASUREMENTID,
// };


// console.log(socket,'socket')

function App() {
  const history = useHistory();
  const dispatch = useDispatch();
  const [ws, setWs] = useState(null);


  // validate if user is logged in
  useEffect(() => {
    if (window.localStorage.getItem('islogged') !== undefined && window.localStorage.getItem('islogged') !== null && window.localStorage.getItem('islogged') == 'true') {
      dispatch(loginSuccess())
    }
  }, [])
  const location = useLocation();

  useEffect(() => {
    // Function to handle the addition and removal of class based on path
    const updateBodyClassBasedOnPath = () => {
      const currentPath = location.pathname;
      // If '/program' is in the path, add the class, otherwise remove it
      if (currentPath.includes('/forgot-password') || currentPath.includes('/login') || currentPath.includes('/resetpassword') || currentPath.includes('/setpassword') || currentPath.includes('/setpassword') || currentPath.includes('/verify') || currentPath.includes('/verifyEmail')) {
        document.body.classList.add('login-class');
      } else {
        document.body.classList.remove('login-class');
      }
    };

    // Call the function initially and on every path change
    updateBodyClassBasedOnPath();
  }, [location.pathname]); // Run this effect when the path changes

  // redux state
  const fullState = useSelector(state => state)

  useEffect(() => {
    const handler = (e) => {
      if (e.key == 'islogged') {
        history.push('/login');
      }
    }
    window.addEventListener('storage', handler)
    return () => {
      window.removeEventListener('storage', handler)
    }
  }, [])


  useEffect(() => {
    // Listen for the logout event
    socket.on('logoutWEB', (data) => {
      dispatch(logoutUser());
      localStorage.removeItem('islogged');
      // sessionStorage.clear();
      localStorage.removeItem('users')
      localStorage.removeItem('token')
      localStorage.setItem('current', 'login');
      // sessionStorage.clear();
      history.push('/login');


    });

    return () => {
      socket.off('logoutWEB');
    };
  }, []);




  // // socketio implementation
  useEffect(() => {


    if (fullState.Login.isLoggedIn == true) {
      socket.connect()
      socket.on('connect', () => {
        console.log(socket.id, 'socket.id')
        dispatch(socketCredentials({ id: socket.id }))
      });

      socket.on('disconnect', () => {

      });
      let newArray = [];

      socket.on('getTriggerWebMobile', res => {

        // let existingObj = newArray.find(obj => obj.chargerId === JSON.parse(res).chargerId && obj.connectorId === JSON.parse(res).connectorId && obj.updateResp === JSON.parse(res).updateResp);
        let parsedRes = JSON.parse(res);

        let index = newArray.findIndex(obj =>
          obj.chargerId === parsedRes.chargerId &&
          obj.connectorId === parsedRes.connectorId

        );
        if (index !== -1) {

          newArray[index] = parsedRes;
        } else {
          newArray.push(parsedRes);
        }


        // if (!existingObj) {
        //   newArray.push(JSON.parse(res))
        // }
        dispatch(socketHeartData(newArray))
        window.localStorage.setItem('socketHeart', JSON.stringify(newArray));

      });

      socket.on('statusNotifications', res => {
        // console.log(res, 'resstatusNotifications!!')
        // console.log(typeof res,'resstatusNotifications!!')
        if (res) {
          let data = dispatch(socketData(JSON.parse(res)))
          // console.log('statusNotifications',data.payload.data)

          window.localStorage.setItem('socketStatus', res);
          dispatch(socketData(JSON.parse(res)))
        }
      });



      socket.on('connect_error', error => {
        console.log(error, 'error');

      });

      socket.on('firmwareUpdate', (res) => {

        dispatch(firmwareStatusAll(res))
      })

      return () => {
        socket.off('connect');
        socket.off('disconnect');
        socket.off('statusNotifications');
        socket.off('connect_error');
        socket.disconnect();
      };
    } else if (fullState.Login.isLoggedIn == false) {

      socket.disconnect()
    }
  }, [fullState.Login.isLoggedIn]);



  return (
    <React.Fragment>

      <Route />
    </React.Fragment>
  );
}

export default App;

