import { useNavigate, useParams } from "react-router-dom"
import Button from "../../components/common/Button"
import { Input, TextArea } from "../../components/common/Input"
import SelectCustom from "../../components/common/selectCustom"
import { ROUTES } from "../../routes/routes"
import { useEffect, useState } from "react"
// import { getProductDetail } from "../../services/api-service"
import { toastEmitter } from "../../utils/toastEmitter"
const options = [
    { value: "active", label: 'Active' },
    { value: "Inactive", label: 'inactive' },
];

const AddProduct = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [productData, setProductData] = useState({});

    const allParams = useParams();
    const productId = allParams?.product_id;

    const navigate = useNavigate();

    const loadProductDetails = async () => {
        try {
            setIsLoading(true);
            const response = await getProductDetail({user_id:productId});
            setProductData(response.data.data)
            setIsLoading(false);
        } catch (err) {
            setIsLoading(false);
            toastEmitter("error", "Unable to reach server.")
            console.log("err -->", err);
        }
    }
    // useEffect(() => {
    //     if (productId) {

    //     }
    // }, [])
    return (
        <div className="outlet-container">
            <div className="pb-4 mb-3 border-bottom border-bottom-1 d-flex justify-content-between align-items-center">
                <h3>Add New Product</h3>
                <Button label="Back" onClick={() => navigate(ROUTES.PRODUCTS)} icon={<i className="bi bi-arrow-left"></i>} />
            </div>
            <div className="container">
                <div className="row">
                    <div className="col-md-6 col-12 ">
                        <h5 className="mt-md-3 pb-3 mb-4 border-bottom ">Product information</h5>
                        <div className="row gy-4">
                            <div className="col-6"><SelectCustom options={options} label={"Unlock Product"} /></div>
                            <div className="col-6"><Input type={"text"} placeholder={"Enter Product Code*"} label={"Product Code"} required={true} /></div>
                            <div className="col-12"><Input type={"text"} placeholder={"Enter Product Code*"} label={"Product Name"} required={true} /></div>
                            <div className="col-12"><TextArea label={"Short Description"} /></div>
                            <div className="col-12"><TextArea label={"Important Note"} /></div>
                        </div>
                    </div>
                    <div className="col-md-6 col-12">
                        <h5 className="mt-5 mt-md-3 pb-3 mb-4 border-bottom ">Category information</h5>
                        <div className="row gy-4">
                            <div className="col-6"><SelectCustom options={options} label={"Sub Category"} /></div>
                            <div className="col-6"><SelectCustom options={options} label={"Sub Category"} /></div>
                            <div className="col-12"><h5 className=" pb-3 mb-2 border-bottom ">Price information</h5></div>

                            <div className="col-md-4 col-6"><Input type={"text"} label={"Selling Price"} required={true} /></div>
                            <div className="col-md-4 col-6"><Input type={"text"} label={"Discount Price"} required={true} /></div>
                            <div className="col-md-4 col-6"><Input type={"text"} label={"Most Popular"} required={true} /></div>

                            <div className="col-md-4 col-6"><Input type={"text"} label={"Product Stock"} required={true} /></div>
                            <div className="col-md-4 col-6"><Input type={"text"} label={"Weight Unit"} required={true} /></div>
                            <div className="col-md-4 col-6"><Input type={"text"} label={"Product Weight"} required={true} /></div>

                            <div className="col-md-4 col-6"><Input type={"text"} label={"Width(CM)"} required={true} /></div>
                            <div className="col-md-4 col-6"><Input type={"text"} label={"Height(CM)"} required={true} /></div>
                            <div className="col-md-4 col-6"><Input type={"text"} label={"Length(CM)"} required={true} /></div>

                            {/* <div className="col-12"><FileUpload /></div> */}
                        </div>
                    </div>
                </div>
            </div>
            <div className="d-flex justify-content-center mt-5">
                <Button type="primary" label="Save" extraCss={"w-25"} />
            </div>
        </div>
    )
}
export default AddProduct