import { ROUTES } from "../../routes/routes"

const sidebar_menu = [
    {
        section: "Dashboard",
        icon:<i className="bi bi-box fs-5"></i>,
        items: [
            {
                label: 'Overview',
                icon: "",
                path: ROUTES.OVERVIEW,
            },
            {
                label: 'Sales Analytics',
                icon: "",
                path: ROUTES.SALESANALYTICS,
            },
            {
                label: 'Sales Report',
                icon: "",
                path: ROUTES.SALESREPORT,
            },
            {
                label: 'Product Report',
                icon: "",
                path: ROUTES.PRODUCTREPORT,
            }

        ]
    },
    {
        section: "Customers",
        icon:<i className="bi bi-people fs-5" ></i>,
        items: [
            {
                label: 'All Customers',
                icon: '',
                path: ROUTES.CUSTOMERS,
            },
            {
                label: 'All Feedback',
                icon: '',
                path: ROUTES.FEEDBACKS,
            }
        ]
    },
    {
        section: "Category",
        icon:<i className="bi bi-layers fs-5" ></i>,
        items: [
            {
                label: 'All Category',
                icon: '',
                path: ROUTES.ALLCATEGORY,
             
            },
            {
                label: 'All SubCategory',
                icon: '',
                path: ROUTES.ALLSUBCATEGORY,
              
            }
        ]
    },
    {
        section: "Products",
        icon:<i className="bi bi-archive fs-5" ></i>,
        items: [
            {
                label: 'Products',
                icon: '',
                path: ROUTES.PRODUCTS, 
            },
            {
                label: 'Attributes',
                icon: '',
                path: ROUTES.ATTRIBUTES,
            },
            {
                label: 'Terms',
                icon: '',
                path: ROUTES.TERMS,
            }
        ]
    },
    {
        section: "Orders",
        icon:<i className="bi bi-cart-dash-fill fs-5" ></i>,
        items: [
            {
                label: 'Manage Orders',
                icon: '',
                path: '', 
            },
            {
                label: 'Return and Replace',
                icon: '',
                path: '',
            },
            {
                label: 'Payment History',
                icon: '',
                path: '',
            }
        ]
    },
    {
        section: "Staff Management",
        icon:<i className="bi bi-person-fill-gear fs-5" ></i>,
        items: [
            {
                label: 'Roles',
                icon: '',
                path: ROUTES.ROLES, 
            },
            {
                label: 'Employee',
                icon: '',
                path: ROUTES.EMPLOYEES,
            }
        ]
    },
    {
        section: "Banner Slider",
        icon:<i className="bi bi-sliders fs-5" ></i>,
        items: [
            {
                label: 'Manage Slider',
                icon: '',
                path: ROUTES.BANNERSLIDERS, 
            }
        ]
    },
    {
        section: "Enquiry",
        icon:<i className="bi bi-pencil-square fs-5" ></i>,
        path:ROUTES.ENQUIRIES,
        items: []
    },,
    {
        section: "Unlocking Products",
        icon:<i className="bi bi-cart-check fs-5" ></i>,
        items: [
            {
                label: 'Manage Products',
                icon: '',
                path: ROUTES.UNLOCKINGPRODUCTS, 
            }
        ]
    },
    {
        section: "Coupons",
        icon:<i className="bi bi-cash fs-5" ></i>,
        items: [
            {
                label: 'Manage Coupon',
                icon: '',
                path: ROUTES.COUPONS, 
            }
        ]
    },
    {
        section: "Shippings",
        icon:<i className="bi bi-rocket-takeoff fs-5" ></i>,
        items: [
            {
                label: 'Manage Shippings',
                icon: '',
                path: ROUTES.SHIPMENTS, 
            },
            {
                label: 'Shipping slot',
                icon: '',
                path: ROUTES.SHIPMENTSLOTS, 
            },
        ]
    },
    {
        section: "Delivery Management",
        icon:<i className="bi bi-truck fs-5" ></i>,
        items: [
            {
                label: 'All Delivery Executive',
                icon: '',
                path: ROUTES.DELIVERYEXECUTIVES, 
            },
            {
                label: 'Delivery Executive Track',
                icon: '',
                path: ROUTES.DELIVERYEXECUTIVETRACK, 
            },
        ]
    },
    {
        section: "Settings",
        icon:<i className="bi bi-gear fs-5" ></i>,
        items: [
            {
                label: 'General Settings',
                icon: '',
                path: ROUTES.GENERALSETTING, 
            },
            {
                label: 'Warehouse Settings',
                icon: '',
                path: ROUTES.WAREHOUSESETTING, 
            },
        ]
    }
]

export default sidebar_menu