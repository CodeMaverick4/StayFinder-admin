import { useNavigate } from "react-router-dom"
import Button from "../../components/common/Button"
import { ROUTES } from "../../routes/routes"
import DataTableCustom from "../../components/common/DataTableCustom";
import Slider from "../../components/common/Slider";
import { useEffect, useRef, useState } from "react";
// import { getProducts, setProductStatus } from "../../services/api-service";
import { toastEmitter } from "../../utils/toastEmitter";
import { Input } from "../../components/common/Input";
import { debounce } from "lodash";

const Products = () => {
    const [rows, setRows] = useState([]);    

    // +---------------------+
    const [isLoading, setIsLoading] = useState(false);
    const [searchValue,setSearchValue] = useState("");
    const [payload, setPayload] = useState({
        pageIndex: 1,
        pageSize: 10,
        searchText: "",
        direction: "asc",
        filterByFieldName: "product_name"
    });

    const navigate = useNavigate();

    const handleNavigate = (id) => {
        navigate(`${ROUTES.ADDPRODUCT}${id}`)
    };

    const columns = [
        { name: 'S.No', selector: (row, index) => index + 1, sortable: false, width: "60px" },
        { name: 'Image', cell: row => <img src={row.product_thumbnail} alt="product" width={40} height={40} style={{ borderRadius: "50%" }} />, width: "80px" },
        { name: 'Product Name', selector: row => row.product_name, sortable: true },
        { name: 'Price', selector: row => row.selling_price, sortable: true },
        { name: 'Product Type', selector: row => row.product_type, sortable: true },
        { name: 'Stock', selector: row => row.product_stock, sortable: true },
        { name: 'Status', selector: row => <Slider status={row.status === "1" ? true : false} onClick={() => handleStatusChange(row.id, row.status === "1" ? 0 : 1)} /> },
        { name: 'Action', selector: row => <i className="bi bi-pen datatable_edit_icon" onClick={()=>handleNavigate(row.id)}></i>, center: true }
    ];

    const handleStatusChange = async (id, status) => {
        try {
            const response = await setProductStatus({ "id": id, "status": status })
            toastEmitter("success", response.data.message);
            await loadProducts();
        } catch (err) {
            console.log("error");
            toastEmitter("error", "Unable to change the status");
        }
    }

    const loadProducts = async () => {
        try {
            setIsLoading(true);
            const response = await getProducts(payload);
            setRows(response.data.data)
            setIsLoading(false);
        } catch (err) {
            setIsLoading(false);
            toastEmitter("error", "Unable to reach server.")
            console.log("err -->", err);
        }
    }
    
    // debounce search
    const debouncedSetCategory = useRef(debounce((e)=>setPayload(prev=>({...prev,searchText:e.target.value})),800)).current    
    const handleSearch=(e)=>{
        setSearchValue(e.target.value);
        debouncedSetCategory(e)        
    }
    
    useEffect(() => {        
        loadProducts()        
    }, [payload]);
    
    return (
        <>
            <h4 className="mb-4">All Products</h4>
            <div className="outlet-container">                
                <div className="d-flex justify-content-between mb-4">
                    <div><Input type={"text"} placeholder={"Search"} value={searchValue} label={"Search"} onChange={handleSearch}/></div>
                    <Button type="primary" label="Create New Product" onClick={() => navigate(ROUTES.ADDPRODUCT)} />
                </div>
                <DataTableCustom
                    _tblColumns={columns}
                    _rowData={rows}
                    _totalRows={payload.total}
                    pageSize={payload.pageSize}
                    setPayload={setPayload}
                    isLoading={isLoading}
                />
            </div>
        </>
    )
}
export default Products