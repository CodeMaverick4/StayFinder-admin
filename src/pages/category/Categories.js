import { useNavigate } from "react-router-dom"
import Button from "../../components/common/Button"
import { ROUTES } from "../../routes/routes"
import DataTableCustom from "../../components/common/DataTableCustom"
import Slider from "../../components/common/Slider";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toastEmitter } from "../../utils/toastEmitter";
import { getCategories, setCategoryStatus } from "../../services/api-service";
import { API_URL } from "../../services/api-url-constant";
import { Input } from "../../components/common/Input";
import { debounce } from "lodash";
import Modal from "../../components/common/modal";


const Categories = () => {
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

    // model 
    const [showModel, setShowModel] = useState(true);


    const navigate = useNavigate();

    const handleNavigate = (category) => {
        navigate(ROUTES.ADDCATEGORY, { state: { categoryDetail: category } })
    };

    const handleStatusChange = async (id, status) => {
        try {
            const response = await setCategoryStatus({ "id": id, "status": status })
            
            let category_name = ""
            const updated_rows = rows.map((row) => {
                if (row.id === id) {                    
                    category_name = row.category_name
                    return { ...row, 'status': status }
                } else {
                    return row
                }
            })
            // console.log("updated rows -->", updated_rows)
            setRows(updated_rows)            
            toastEmitter("success", `${category_name} ${response.data.message}`);
            return;
        } catch (err) {
            console.log("error");
            toastEmitter("error", "Unable to change the status");
        }
    }

    const columns = useMemo(()=>[
        // { name: "S.No", selector: (row, index) => index + 1, width: '100px', center: "true" },
        { name: "S.No", selector: (row, index) => row.id, width: '100px', center: "true" },
        { name: "Category Name", selector: (row) => row.category_name, sortField: "category_name", sortable: "true" },
        { name: "Image", cell: (row) => (<img src={`${API_URL.imageUrl}${row.category_image}`} alt={row.name} width="40" height="40" style={{ borderRadius: "50%", objectFit: "cover" }} />), },
        { name: 'Status', cell: row => <Slider status={Number(row.status)} onClick={() => handleStatusChange(row.id, Number(row.status) === 1 ? 0 : 1)} />, },
        { name: 'Action', cell: row => <i className="bi bi-pen datatable_edit_icon" onClick={() => handleNavigate(row)}></i>, center: "true" }
    ],[rows]);

    const loadCategories = async () => {
        try {
            setIsLoading(true);
            const response = await getCategories(payload);
            setRows(response.data.data)
            setTotal(response.data.total)
            setIsLoading(false);
        } catch (err) {
            setIsLoading(false);
            toastEmitter("error", "Unable to reach server.")
            console.log("err -->", err);
        }
    }

    // debounce search
    const debouncedSearchCategory = debounce((value) => {
            if (value === '') {
                setPayload(prev => ({ ...prev, filterByFieldName: "id", searchText: "" }))
            } else {
                setPayload(prev => ({ ...prev, searchText: value, filterByFieldName: "category_name" }))
            }
        }, 800)

    const handleSearch = useCallback((e) => {
        const value = e.target.value;
        setSearchValue(value);
        debouncedSearchCategory(value);
    }, []);

    const handleCreateCategory = useCallback(() => navigate(ROUTES.ADDCATEGORY), []);

    const { pageIndex, pageSize, searchText, direction, filterByFieldName } = payload;
    useEffect(() => {
        loadCategories();
    }, [pageIndex, pageSize, searchText, direction, filterByFieldName])

    return (
        <>
            <h3 className=" mb-4">All Categories</h3>
            <div className="outlet-container">
                <div className="d-flex gap-3 flex-column flex-md-row justify-content-between mb-4">
                    <div><Input type={"text"} placeholder={"Search"} label={"Search"} onChange={handleSearch} /></div>
                    <Button type="primary" label="Create New Category" onClick={handleCreateCategory} />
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
            {/* <Modal show={false} title={"Add new Category"}/> */}
        </>
    )
}
export default Categories