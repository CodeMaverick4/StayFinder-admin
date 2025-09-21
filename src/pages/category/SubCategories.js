import { useNavigate } from "react-router-dom"
import Button from "../../components/common/Button"
import { ROUTES } from "../../routes/routes"
import DataTableCustom from "../../components/common/DataTableCustom"
import { useCallback, useEffect, useMemo, useState } from "react";
import Slider from "../../components/common/Slider";
import { toastEmitter } from "../../utils/toastEmitter";
import { getSubCategories, setSubCategoryStatus } from "../../services/api-service";
import { Input } from "../../components/common/Input";
import { debounce } from "lodash";
import { API_URL } from "../../services/api-url-constant";

const SubCategories = () => {
    const [rows, setRows] = useState([]);
    const [total, setTotal] = useState(0);
    // +---------------------+
    const [isLoading, setIsLoading] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const [payload, setPayload] = useState({
        pageIndex: 1,
        pageSize: 10,
        searchText: "",
        direction: "desc",
        filterByFieldName: "id"
    });

    const navigate = useNavigate()

    const handleNavigate = (subCategory) => {
        navigate(ROUTES.ADDSUBCATEGORY, { state: { subCategoryDetail: subCategory } })
    };

    const handleStatusChange = async (id, status) => {
        try {
            const response = await setSubCategoryStatus({ "id": id, "status": status })
            let subcategory_name = ""
            const updated_rows = rows.map((row) => {
                if (row.id === id) {                    
                    subcategory_name = row.subcategory_name
                    return { ...row, 'status': status }
                } else {
                    return row
                }
            })
            setRows(updated_rows)
            toastEmitter("success", `${subcategory_name} ${response.data.message}`);
        } catch (err) {
            console.log("error");
            toastEmitter("error", "Unable to change the status");
        }
    }

    const columns = useMemo(()=>[
        { name: "S.No", selector: (row, index) => index + 1 },
        { name: "Sub Category Name", selector: (row) => row.subcategory_name ,sortField:"subcategory_name",sortable:"true"},
        { name: "Image", cell: (row) => (<img src={`${API_URL.imageUrl}${row.subcategory_image}`} alt={"image"} width="40" height="40" style={{ borderRadius: "50%", objectFit: "cover" }} />) },
        { name: 'Main Category', selector: row => row.category_id },
        { name: 'Active', selector: row => <Slider status={Number(row.status)} onClick={() => handleStatusChange(row.id, Number(row.status) === 1 ? 0 : 1)} /> },
        { name: 'Action', selector: row => <i className="bi bi-pen datatable_edit_icon" onClick={() => handleNavigate(row)}></i>, center: "0" }
    ],[rows]);

    const loadSubCategories = async () => {
        try {
            setIsLoading(true);
            const response = await getSubCategories(payload);
            setRows(response.data.data)
            setTotal(response.data.total)
            setIsLoading(false);
        } catch (err) {
            setIsLoading(false);
            toastEmitter("error", err.response.message)
            // console.log("err -->", err);
        }
    }

    // debounce search
    const debouncedSearchSubCategory = debounce((value) => {
            if (value === '') {
                setPayload(prev => ({ ...prev, filterByFieldName: "id", searchText: "" }))
            } else {
                setPayload(prev => ({ ...prev, searchText: value, filterByFieldName: "subcategory_name" }))
            }
        }, 800)
    
    const handleSearch = useCallback((e) => {
        const value = e.target.value;
        setSearchValue(value);
        debouncedSearchSubCategory(value);
    },[]);

    const handleCreateSubCategory = useCallback(() => navigate(ROUTES.ADDSUBCATEGORY), []);

    const { pageIndex, pageSize, searchText, direction, filterByFieldName } = payload;
    useEffect(() => {
        loadSubCategories();
    }, [pageIndex, pageSize, searchText, direction, filterByFieldName])

    return (
        <>
            <h3 className=" mb-4">All Sub Categories</h3>
            <div className="outlet-container">
                <div className="d-flex gap-3 flex-column flex-md-row justify-content-between mb-4">
                    <div><Input type={"text"} placeholder={"Search"} label={"Search"} onChange={handleSearch} /></div>
                    <Button type="primary" label="Create New Sub Category" onClick={handleCreateSubCategory} />
                </div>
                <DataTableCustom
                    _tblColumns={columns}
                    _rowData={rows}
                    _totalRows={total}
                    pageSize={pageSize}
                    setPayload={setPayload}
                    isLoading={isLoading}
                />
            </div>
        </>
    )
}
export default SubCategories