import { useNavigate } from "react-router-dom"
import Button from "../../components/common/Button"
import { ROUTES } from "../../routes/routes"
import DataTableCustom from "../../components/common/DataTableCustom";
import Slider from "../../components/common/Slider";
import { useEffect, useRef, useState } from "react";
import { getTerms, setTermStatus } from "../../services/api-service";
import { toastEmitter } from "../../utils/toastEmitter";
import SelectCustom from "../../components/common/selectCustom";
import { Input } from "../../components/common/Input";
import { debounce } from "lodash";

const Terms = () => {
    const [rows, setRows] = useState([]);
    
    // +---------------------+
    const [searchValue, setSearchValue] = useState("")
    const [isLoading, setIsLoading] = useState(false);
    const [payload, setPayload] = useState({
        pageIndex: 1,
        pageSize: 10,
        searchText: "",
        direction: "asc",
        filterByFieldName: "name"
    });

    const navigate = useNavigate();

    const handleNavigate = () => {
        navigate(ROUTES.ADDCATEGORY)
    };

    const columns = [
        { name: 'S.No', selector: (row, index) => index + 1, sortable: false },
        { name: 'Term Name', cell: row => row.name },
        { name: 'Status', selector: row => <Slider status={Number(row.status)} onClick={() => handleStatusChange(row.id, Number(!row.status))} /> },
        { name: 'Action', cell: row => <i className="bi bi-pen datatable_edit_icon" ></i>, center: true }
    ];

    const handleStatusChange = async (id, status) => {
        try {
            const response = await setTermStatus({ "id": id, "status": status })
            toastEmitter("success", response.data.message);
            await loadTerms();
        } catch (err) {
            console.log("error");
            toastEmitter("error", "Unable to change the status");
        }
    }

    const loadTerms = async () => {
        try {
            setIsLoading(true);
            const response = await getTerms(payload);
            setRows(response.data.data)
            setIsLoading(false);
        } catch (err) {
            setIsLoading(false);
            toastEmitter("error", "Unable to reach server.")
            console.log("err -->", err);
        }
    }

    // debounce search
    const debouncedSetCategory = useRef(debounce((e) => setPayload(prev => ({ ...prev, searchText: e.target.value })), 800)).current
    const handleSearch = (e) => {
        setSearchValue(e.target.value);
        debouncedSetCategory(e)
    }

    useEffect(() => {
        loadTerms();
    }, [payload])

    const options = [
        { value: "active", label: 'Active' },
        { value: "Inactive", label: 'inactive' },
    ]
    return (
        <>
            <h4 className="mb-4">All Terms</h4>
            <div className="row">
                <div className="outlet-container col-7">
                    <div className="mb-3 "><Input type={"text"} placeholder={"Search"} value={searchValue} label={"Search"} onChange={handleSearch} parentDivCss="w-50"/></div>
                    <DataTableCustom
                        _tblColumns={columns}
                        _rowData={rows}
                        _totalRows={payload.total}
                        pageSize={payload.pageSize}
                        setPayload={setPayload}
                        isLoading={isLoading}
                    />
                </div>
                <div className="col-5">
                    <div className="outlet-container">
                        <h4>Add Term</h4>
                        <Input type={"text"} placeholder={"Enter Attribute Name"} label={"Term Name"} required={true} parentDivCss="mt-4" />
                        <SelectCustom options={options} label={"Select Attribute"} parentDivCss="mt-4" required={true} />
                        <SelectCustom options={options} label={"Select Category"} parentDivCss="mt-4" required={true} />
                        <Button extraCss="mt-4" type="primary" label="Add Term" onClick={() => navigate(ROUTES.ADDPRODUCT)} />
                    </div>
                </div>
            </div>
        </>
    )
}
export default Terms