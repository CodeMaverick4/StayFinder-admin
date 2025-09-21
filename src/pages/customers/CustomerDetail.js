import { useNavigate, useParams } from "react-router-dom"
import Button from "../../components/common/Button"
import { Input } from "../../components/common/Input"
import SelectCustom from "../../components/common/selectCustom"
import { ROUTES } from "../../routes/routes"
import { useEffect, useState } from "react"
import { getCustomerDetails } from "../../services/api-service"
import { toastEmitter } from "../../utils/toastEmitter"
import { CUSTOMERDUMMYIMAGE } from "../../utils/image-constants"

const options = [
    { value: "active", label: 'Active' },
    { value: "Inactive", label: 'inactive' },
]
const CustomerDetails = () => {
    const [customerData, setCustomerData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const allParams = useParams();
    const customerId = allParams?.customer_id;

    const navigate = useNavigate();

    const loadCustomerDetails = async () => {
        try {
            setIsLoading(true);
            const response = await getCustomerDetails({ user_id: customerId });
            setCustomerData(response.data.data)
            setIsLoading(false);
        } catch (err) {
            setIsLoading(false);
            toastEmitter("error", "Unable to reach server.")
            console.log("err -->", err);
        }
    }

    useEffect(() => {
        if (customerId) {
            loadCustomerDetails()
        }
    }, []);
    return (
        <>
            <h3 className=" mb-4">Customer Details</h3>
            <div className="outlet-container ">
                <div className="d-flex justify-content-end">
                    <Button label="Back" onClick={() => navigate(ROUTES.CUSTOMERS)} icon={<i class="bi bi-arrow-left"></i>} />
                </div>
                <div className="row mt-4" >
                    <div className="col-5 d-flex justify-content-center">
                        <img src={customerData?.image || CUSTOMERDUMMYIMAGE} alt="customer image" width={150} />
                    </div>
                    <div className="col-7 d-flex align-items-center">
                        <div >
                            <p>Customer Name <span >{customerData?.name}</span></p>
                            <p>Customer Email <span>{customerData?.email}</span></p>
                            <p>Customer Phone <span>{customerData?.phone_number}</span></p>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default CustomerDetails