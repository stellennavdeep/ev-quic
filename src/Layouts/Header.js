import React, { useEffect, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Dropdown, DropdownMenu, DropdownToggle, DropdownItem } from 'reactstrap';

//import images
// import logoSm from "../assets/images/logo-sm.png";
// import logoDark from "../assets/images/logo-dark.png";
// import logoLight from "../assets/images/logo-light.png";

//import Components
// import SearchOption from '../Components/Common/SearchOption';
import FullScreenDropdown from '../Components/Common/FullScreenDropdown';
import NotificationDropdown from '../Components/Common/NotificationDropdown';
import ProfileDropdown from '../Components/Common/ProfileDropdown';
import avatar from '../assets/images/users/avatar-1.jpg'
import { getValueFromObject } from '../helpers/helper.service';
import { socket } from '../App';
import { logoutUserSuccess } from '../store/actions';
import { decryptResponseData } from '../helpers/encryptDecrypt'

const Header = ({ headerClass }) => {
    const history = useHistory();
    const location = useLocation();
    const dispatch = useDispatch();
    const [search, setSearch] = useState(false);
    const [isProfileDropdown, setIsProfileDropdown] = useState(false);
    
    const toogleSearch = () => {
        setSearch(!search);
    };
    
    const toggleProfileDropdown = () => {
        setIsProfileDropdown(!isProfileDropdown);
    };
    
    // const userDetails = JSON.parse(sessionStorage.getItem('users'));
    const userDetails = JSON.parse(localStorage.getItem('users'));
    
    // Check if current path matches profile or logout
    const isProfileActive = location.pathname === '/profile' || location.pathname.startsWith('/profile/');
    const isLogoutActive = location.pathname === '/logout';
    
    // Apply active class to dropdown items based on current route
    useEffect(() => {
        const applyActiveClass = () => {
            // Find profile dropdown item by ID - try multiple times if not found
            let profileItem = document.getElementById('profile-dropdown-item');
            if (!profileItem) {
                // Try finding by text content as fallback
                const allItems = document.querySelectorAll('.dropdown-item');
                allItems.forEach(item => {
                    if (item.textContent && item.textContent.includes('Profile')) {
                        profileItem = item;
                    }
                });
            }
            
            if (profileItem) {
                if (isProfileActive) {
                    profileItem.classList.add('active');
                    profileItem.classList.add('nav-link');
                    profileItem.classList.add('menu-link');
                } else {
                    profileItem.classList.remove('active');
                }
            }
            
            // Find logout dropdown item by ID
            let logoutItem = document.getElementById('logout-dropdown-item');
            if (!logoutItem) {
                // Try finding by text content as fallback
                const allItems = document.querySelectorAll('.dropdown-item');
                allItems.forEach(item => {
                    if (item.textContent && item.textContent.includes('Logout')) {
                        logoutItem = item;
                    }
                });
            }
            
            if (logoutItem) {
                if (isLogoutActive) {
                    logoutItem.classList.add('active');
                    logoutItem.classList.add('nav-link');
                    logoutItem.classList.add('menu-link');
                } else {
                    logoutItem.classList.remove('active');
                }
            }
        };
        
        // Apply immediately
        applyActiveClass();
        
        // Also apply when route changes or dropdown opens (with small delay to ensure DOM is ready)
        const timer = setTimeout(() => {
            applyActiveClass();
        }, 50);
        
        // Apply again when dropdown opens
        if (isProfileDropdown) {
            const dropdownTimer = setTimeout(() => {
                applyActiveClass();
            }, 150);
            return () => {
                clearTimeout(timer);
                clearTimeout(dropdownTimer);
            };
        }
        
        return () => clearTimeout(timer);
    }, [location.pathname, isProfileActive, isLogoutActive, isProfileDropdown]);
    
    const handleLogout = () => {
        history.push('/logout');
        dispatch(logoutUserSuccess());
        window.localStorage.removeItem('islogged');
        window.localStorage.removeItem('users');
        window.localStorage.removeItem('token');
        window.localStorage.removeItem('businessLogo');
        window.localStorage.removeItem('businessName');
        window.localStorage.setItem('current', 'login');
        document.getElementById('12').setAttribute("data-theme", '#37D3EE');
    };
    
    const firstName = decryptResponseData(getValueFromObject('firstName', userDetails, ''))?.charAt(0)?.toUpperCase() + decryptResponseData(getValueFromObject('firstName', userDetails, ''))?.slice(1);
    const lastName = decryptResponseData(getValueFromObject('lastName', userDetails, ''))?.charAt(0)?.toUpperCase() + decryptResponseData(getValueFromObject('lastName', userDetails, ''))?.slice(1);
    const fullName = `${firstName} ${lastName}`;


    // let imageUser = '';
    // let name = '';
    // useEffect(() => {
    //     if (userDetails) {
    //         name = `${userDetails?.firstName} ${userDetails?.lastName}`

    //         imageUser = name.toUpperCase().match(/\b\w/g).join('');

    //     }
    // }, [userDetails]);
    // const { userDetails } = useSelector(state => ({
    //     userDetails: state?.Login?.loginData
    // }));


    const { data } = useSelector(state => ({
        data: state?.DashboardProject?.dashboardData?.data
    }))


    const toogleMenuBtn = () => {
        var windowSize = document.documentElement.clientWidth;

        if (windowSize > 767)
            document.querySelector(".hamburger-icon").classList.toggle('open');

        //For collapse horizontal menu
        if (document.documentElement.getAttribute('data-layout') === "horizontal") {
            document.body.classList.contains("menu") ? document.body.classList.remove("menu") : document.body.classList.add("menu");
        }

        //For collapse vertical menu
        if (document.documentElement.getAttribute('data-layout') === "vertical") {
            if (windowSize < 1024.99 && windowSize > 767) {
                document.body.classList.add('vertical-sidebar-enable');
                // (document.documentElement.getAttribute('data-sidebar-size') === 'sm') ? document.documentElement.setAttribute('data-sidebar-size', '') : document.documentElement.setAttribute('data-sidebar-size', 'sm');
            }
            else if (windowSize > 1024.99) {
                document.body.classList.remove('vertical-sidebar-enable');
                (document.documentElement.getAttribute('data-sidebar-size') === 'lg') ? document.documentElement.setAttribute('data-sidebar-size', 'sm') : document.documentElement.setAttribute('data-sidebar-size', 'lg');
            }
            else if (windowSize <= 1024.99) {
                document.body.classList.add('vertical-sidebar-enable');
                document.documentElement.setAttribute('data-sidebar-size', 'lg');
            }
        }

        //Two column menu
        if (document.documentElement.getAttribute('data-layout') === "twocolumn") {
            document.body.classList.contains('twocolumn-panel') ? document.body.classList.remove('twocolumn-panel') : document.body.classList.add('twocolumn-panel');
        }
    };
    return (
        <React.Fragment>
            <header id="page-topbar" className={headerClass}>
                <div className="layout-width">
                    <div className="navbar-header">
                        <div className="d-flex">

                            {/* <div className="navbar-brand-box horizontal-logo">
                                <Link to="/" className="logo logo-dark">
                                    <span className="logo-sm">
                                        <img src={logoSm} alt="" height="22" />
                                    </span>
                                    <span className="logo-lg">
                                        <img src={logoDark} alt="" height="17" />
                                    </span>
                                </Link>

                                <Link to="/" className="logo logo-light">
                                    <span className="logo-sm">
                                        <img src={logoSm} alt="" height="22" />
                                    </span>
                                    <span className="logo-lg">
                                        <img src={logoLight} alt="" height="17" />
                                    </span>
                                </Link>
                            </div> */}

                            <button
                                onClick={toogleMenuBtn}
                                type="button"
                                className="btn btn-sm px-3 fs-16 header-item vertical-menu-btn topnav-hamburger"
                                id="topnav-hamburger-icon">
                                <span className="hamburger-icon">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </span>
                            </button>


                            {/* <SearchOption /> */}
                        </div>

                        <div className="d-flex align-items-center">

                            {/* FullScreenDropdown */}
                            <FullScreenDropdown />

                            {/* NotificationDropdown */}
                            {/* <NotificationDropdown /> */}

                            {/* ProfileDropdown */}
                            <Dropdown isOpen={isProfileDropdown} toggle={toggleProfileDropdown} className="ms-sm-3 header-item">
                                <DropdownToggle tag="button" type="button" className="btn profileRight d-flex align-items-center justify-content-center" style={{ border: 'none', background: 'transparent', padding: 0 }}>
                                    <div className='left'>
                                        <div className='main'>
                                            {userDetails?.profileImage ?
                                                <img src={`${process.env.REACT_APP_CLOUDINARY_URL}${userDetails?.profileImage}`} alt='' />
                                                : <span style={{ color: '#fff' }}>{`${decryptResponseData(userDetails?.firstName)} ${decryptResponseData(userDetails?.lastName)}`?.toUpperCase()?.match(/\b\w/g)?.join('')}</span>
                                            }
                                        </div>
                                    </div>
                                    <div className='right'>
                                        <p className='text'>
                                            {fullName}
                                        </p>
                                    </div>
                                </DropdownToggle>
                                <DropdownMenu className="dropdown-menu-end" style={{ minWidth: '200px' }}>
                                    <h6 className="dropdown-header">Welcome {firstName}!</h6>
                                    <DropdownItem 
                                        onClick={() => {
                                            setIsProfileDropdown(false);
                                            history.push('/profile');
                                        }}
                                        className="nav-link menu-link px-3 py-2"
                                        id="profile-dropdown-item"
                                    >
                                        <i className="mdi mdi-account-circle text-muted fs-16 align-middle me-1"></i>
                                        <span className="align-middle">Profile</span>
                                    </DropdownItem>
                                    <div className="dropdown-divider"></div>
                                    <DropdownItem 
                                        onClick={handleLogout}
                                        className="nav-link menu-link px-3 py-2"
                                        id="logout-dropdown-item"
                                    >
                                        <i className="mdi mdi-logout text-muted fs-16 align-middle me-1"></i>
                                        <span className="align-middle">Logout</span>
                                    </DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        </div>
                    </div>
                </div>
            </header>
        </React.Fragment>
    );
};

export default Header;