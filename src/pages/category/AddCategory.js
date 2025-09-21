import { Route, useLocation, useNavigate, useParams } from "react-router-dom"
import Button from "../../components/common/Button"
import FileUpload from "../../components/common/FileUpload"
import { Input } from "../../components/common/Input"
import SelectCustom from "../../components/common/selectCustom"
import { ROUTES } from "../../routes/routes"
import { useEffect, useState } from "react"
import { toastEmitter } from "../../utils/toastEmitter";
import { handleFormInput, handleFormPreRequisite, trimFormData } from "../../utils/form-utils"
import { addEditCategory } from "../../services/api-service"
import { useSelector } from "react-redux"
import { onlyAlphaWithSpace } from "../../utils/regex-constant"
import { API_URL } from "../../services/api-url-constant"

const options = [
    { value: 1, label: 'Active' },
    { value: 0, label: 'Inactive' },
]
const AddCategory = () => {
    const user_data = useSelector(state => state.userDetails).user
    const navigate = useNavigate();
    const location = useLocation();
    const [payload, setPayload] = useState({
        user_id: user_data.id,
        category_name: location.state?.categoryDetail.category_name || "",
        // category_slug: location.state?.categoryDetail.category_slug || "",
        category_image: location.state?.categoryDetail.category_image || "",    
        status: location.state?.categoryDetail.status == "1" ? 1 : 0
    });
    const [formError, setFormError] = useState({
        category_name: "",
        // category_slug: "",
        category_image: ""
    });
    const [isLoading, setIsLoading] = useState(false);


    const handleSubmit = async () => {
        
        // checking for erros 
        const updatedFormData = trimFormData(payload);
        setPayload(updatedFormData);
        const hasError = handleFormPreRequisite(payload, setPayload, formError, setFormError);
        if (hasError) return;

        // calling api 
        try {
            setIsLoading(true);
            const response = await addEditCategory(payload);
            toastEmitter("success", response.data.message)
            setIsLoading(false);
            navigate(ROUTES.ALLCATEGORY);
        } catch (err) {
            setIsLoading(false);
            toastEmitter("error", err?.response?.data?.message || "Unable to reach server.")
            console.log("err -->", err?.response);
        }
    }

    const handleInputChange = (e, validate = null, errorMsg = "") => {
        const { updatedError, updatedValues } = handleFormInput(e, payload, formError, validate, errorMsg);
        setFormError(updatedError);
        setPayload(updatedValues);
    }

    // adding id in payload 
    useEffect(()=>{
        if(location.state?.categoryDetail)
        setPayload(prev=>({...prev,id:location.state.categoryDetail.id}))
    },[]);

    return (
        <>
            <h3 className=" mb-4"> {location?.state?.categoryDetail ? "Edit": "Add New"} Category</h3>
            <div className="outlet-container">
                <div className=" mb-4 d-flex justify-content-end">
                    <h3></h3>
                    <Button label="Back" onClick={() => navigate(ROUTES.ALLCATEGORY)} icon={<i className="bi bi-arrow-left"></i>} />
                </div>
                <div className="row gy-3 ">
                    <div className="col-xl-8 offset-xl-2 col-12">
                        <Input type={"text"} name={'category_name'} value={payload?.category_name} onChange={(e) => handleInputChange(e, onlyAlphaWithSpace, "Category name can only contain letters")} placeholder={"Enter category name"} label={"Category Name"} required={true} />
                        <span className="error-msg">{formError.category_name}</span>
                    </div>

                    <div className="col-xl-8 offset-xl-2 col-12"><SelectCustom options={options} label={"Select Status"} name={'status'} value={options.find(opt => opt.value === Number(payload.status))} onChange={(val) => setPayload(prev => ({ ...prev, "status": val }))} /></div>
                    <div className="col-xl-8 offset-xl-2 col-12"><FileUpload name={"category_image"} imageurl={payload.category_image} folderName={"category"} setFormError={() => setFormError(prev => ({ ...prev, category_image: "" }))} setImageUrl={(url) => setPayload(prev => ({ ...prev, "category_image": url }))} />
                        <span className="error-msg">{formError.category_image}</span>
                    </div>
                </div>
                <div className="d-flex justify-content-center mt-3">
                    <Button type="primary" isLoading={isLoading} label="Save" extraCss={"w-150"} onClick={handleSubmit} />
                </div>
            </div>
        </>
    )
}
export default AddCategory