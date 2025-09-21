import { useCallback, useEffect, useMemo, useState } from "react";
import DataTableCustom from "../../components/common/DataTableCustom";
import { Input } from "../../components/common/Input";
import Slider from "../../components/common/Slider";
import { toastEmitter } from "../../utils/toastEmitter";
import { debounce } from "lodash";
import { getCustomers, setCustomerStatus } from "../../services/api-service";
import { ROUTES } from "../../routes/routes";
import { useNavigate } from "react-router-dom";

const Customers = () => {
    const [rows, setRows] = useState([]);
    const [total, setTotal] = useState(0);
    // +---------------------+
    const [isLoading, setIsLoading] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const [payload, setPayload] = useState({
        pageIndex: 1,
        pageSize: 10,
        searchText: "",
        direction: "asc",
        filterByFieldName: "name"
    });
    const navigate = useNavigate();

    const handleStatusChange = async (id, status) => {
        try {
            const response = await setCustomerStatus({ "id": id, "status": status })
            toastEmitter("success", response.data.message);
            await loadCustomers();
        } catch (err) {
            console.log("error");
            toastEmitter("error", err.response.data.message);
        }
    };

    const columns = useMemo(() => [
        { name: "S.No", selector: (row, index) => index + 1, width: "80px", center: true },
        { name: "Image", cell: (row) => (<img src={row.image} alt={"image"} width="40" height="40" style={{ borderRadius: "50%", objectFit: "cover" }} />), width: "120px", center: true },
        { name: "Full Name", selector: (row) => `${row.name} ${row.last_name}` },
        { name: 'Email', selector: row => row.email, width: "250px" },
        { name: 'Phone Number', selector: row => row.phone_number },
        { name: 'Status', selector: row => <Slider status={Number(row.status)} onClick={() => handleStatusChange(row.id, Number(!row.status))} />, center: true },
        { name: 'Action', selector: row => <i className="bi bi-pen datatable_edit_icon" onClick={() => navigate(`${ROUTES.CUSTOMERDETAIL}${row.id}`)}></i>, center: true }
    ], [rows]);

    const loadCustomers = async () => {
        try {
            setIsLoading(true);
            const response = await getCustomers(payload);
            setRows(response.data.data)
            setTotal(response.data.total);
            setIsLoading(false);
        } catch (err) {
            setIsLoading(false);
            toastEmitter("error", err.response.data.message);
            console.log("err -->", err);
        }
    }

    // debounce search
    const debouncedSearch = debounce((value) => {
        if (value === '') {
            setPayload(prev => ({ ...prev, filterByFieldName: "id", searchText: "" }))
        } else {
            setPayload(prev => ({ ...prev, searchText: value, filterByFieldName: "name" }))
        }
    }, 800)

    const handleSearch = useCallback((e) => {
        const value = e.target.value;
        setSearchValue(value);
        debouncedSearch(value);
    }, []);

    const { pageIndex, pageSize, searchText, direction, filterByFieldName } = payload;
    useEffect(() => {
        loadCustomers();
    }, [pageIndex, pageSize, searchText, direction, filterByFieldName])
    return (
        <>
            <h3 className=" mb-4">All Customers</h3>
            <div className="outlet-container">
                <div className="row mb-3">
                    <div className="col-md-3 offset-md-9 col-12">
                        <Input type={"text"} label={"Search"} placeholder={"Enter Customer Name"} required={true} onChange={handleSearch} />
                    </div>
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
export default Customers