import { useLocation, useNavigate } from "react-router-dom"
import Button from "../../components/common/Button"
import FileUpload from "../../components/common/FileUpload"
import { Input } from "../../components/common/Input"
import SelectCustom from "../../components/common/selectCustom"
import { ROUTES } from "../../routes/routes"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { handleFormInput, handleFormPreRequisite, trimFormData } from "../../utils/form-utils"
import { toastEmitter } from "../../utils/toastEmitter"
import { addEditSubCategory, getCategories } from "../../services/api-service"
import { onlyAlphaWithSpace } from "../../utils/regex-constant"

const options = [
    { value: 1, label: 'Active' },
    { value: 0, label: 'inactive' },
]
const AddSubCategory = () => {
    const user_data = useSelector(state => state.userDetails).user
    const location = useLocation();
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [categoryPayload, setCategoryPayload] = useState({
        pageIndex: 1,
        pageSize: 10,
        searchText: "",
        direction: "asc",
        filterByFieldName: "category_name"
    });
    // console.log(location.state?.subCategoryDetail)
    const [payload, setPayload] = useState({
        user_id: user_data.id,
        subcategory_name: location.state?.subCategoryDetail.subcategory_name || "",
        subcategory_slug: location.state?.subCategoryDetail.subcategory_slug || "",
        category_id: location.state?.subCategoryDetail.category_id || "",
        subcategory_image: location.state?.subCategoryDetail.subcategory_image || "",
        status: location.state?.subCategoryDetail.status == "1" ? 1 : 0
    });
    const [formError, setFormError] = useState({
        subcategory_name: "",
        subcategory_image: ""
    });
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async () => {

        // checking for erros 
        const updatedFormData = trimFormData(payload);
        setPayload(updatedFormData);
        const hasError = handleFormPreRequisite(payload, setPayload, formError, setFormError,['subcategory_slug']);
        console.log("form eror -->",formError)
        if (hasError) return;
        
        // return
        // calling api 
        // return
        try {
            setIsLoading(true);
            const response = await addEditSubCategory(payload);
            toastEmitter("success", response.data.message)
            setIsLoading(false);
            navigate(ROUTES.ALLSUBCATEGORY);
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

    const loadCategories = async () => {
        try {
            setIsLoading(true);
            const response = await getCategories(categoryPayload);
 
            const options = response.data.data.map(cat=>({value:cat.id,label:cat.category_name}))
            setCategories(options)
            setIsLoading(false);
        } catch (err) {
            setIsLoading(false);
            toastEmitter("error", "Unable to reach server.")
            console.log("err -->", err);
        }
    }

    // adding id in payload 
    useEffect(() => {
        if (location.state?.subCategoryDetail)
            setPayload(prev => ({ ...prev, id: location.state.subCategoryDetail.id }))        
    }, []);

    
    useEffect(()=>{
        loadCategories();
    },[categoryPayload.searchText])

console.log(payload)
    return (
        <>
            <h3 className=" mb-4">{location?.state?.categoryDetail ? "Edit" : "Add New "}Sub Category</h3>
            <div className="outlet-container">

                <div className="mb-4 d-flex justify-content-end ">
                    <Button label="Back" onClick={() => navigate(ROUTES.ALLSUBCATEGORY)} icon={<i className="bi bi-arrow-left"></i>} />
                </div>

                <div className="row g-4">
                    <div className="col-xl-5 col-12">
                        <FileUpload name={"subcategory_image"} imageurl={payload.subcategory_image} folderName={"subcategory"} setImageUrl={(url) => setPayload(prev => ({ ...prev, "subcategory_image": url }))}  setFormError={() => setFormError(prev => ({ ...prev, subcategory_image: "" }))}/>
                        <span className="error-msg">{formError.subcategory_image}</span>
                    </div>
                    <div className="col-xl-5 col-12">
                        <SelectCustom options={categories} label={"Choose Category"} name={"category_id"} value={categories.find(cat=>cat.value === payload.category_id)} required={true} onInputChange={(inputValue)=>setCategoryPayload(prev=>({...prev,searchText:inputValue}))} onChange={(val) => setPayload(prev => ({ ...prev, "category_id": val }))} />
                        <span className="error-msg">{formError.category_id}</span>
                        <Input type={"text"} placeholder={"Sub Category Name"} label={"Sub Category Name"} parentDivCss={"mt-4"} name={"subcategory_name"} required={true} value={payload?.subcategory_name} onChange={(e) => handleInputChange(e, onlyAlphaWithSpace, "Category name can only contain letters")}  />
                        <span className="error-msg">{formError.subcategory_name}</span>
                        <SelectCustom options={options} label={"Select Status"} parentDivCss={"mt-4"} required={true}  name={'status'} value={options.find(opt => opt.value === Number(payload.status))} onChange={(val) => setPayload(prev => ({ ...prev, "status": val }))} />
                         
                    </div>
                </div>
                <div className="d-flex justify-content-center mt-5">
                    <Button type="primary" label="Save" extraCss={"w-150"} onClick={handleSubmit} isLoading={isLoading}/>
                </div>
            </div>
        </>
    )
}
export default AddSubCategory