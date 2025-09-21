import { useState } from "react"
import Button from "../../components/common/Button"
import DateInput from "../../components/common/dateInput"
import SelectCustom from "../../components/common/selectCustom"
import DataTableCustom from "../../components/common/DataTableCustom";

const columns = [
    {
        name: 'Order ID',
        selector: row => row.orderId,
    },
    {
        name: 'Date Placed',
        selector: row => row.placed,
        sortable: true
    },
    {
        name: 'Total Amount',
        selector: row => row.amount,
    },
    {
        name: 'Status',
        selector: row => {
            if (row.status === 'Confirmed') {
                return <span className="table_status_conform">Confirmed</span>
            } else if (row.status === 'Pending') {
                return <span className="table_status_pending">Pending</span>
            } else if (row.status === 'Pending Payment') {
                return <span className="table_status_pending_payment">Pending Payment</span>
            } else {
                return <span className="table_status_canceled">Cancled</span>
            }
        },
    },
    {
        name: 'Payment Method',
        selector: row => row.paymentMethod,
        // center:true
    },
];
const data = [
    {
        orderId: 'ORD-1001',
        placed: '2025-08-01',
        amount: '$120.00',
        status: 'Pending Payment',
        paymentMethod: "Razor pay"
    },
    {
        orderId: 'ORD-1002',
        placed: '2025-08-02',
        amount: '$250.00',
        status: 'Confirmed',
        paymentMethod: "Razor pay"
    },
    {
        orderId: 'ORD-1003',
        placed: '2025-08-03',
        amount: '$75.50',
        status: 'Cancelled',
        paymentMethod: "Razor pay"
    },
    {
        orderId: 'ORD-1004',
        placed: '2025-08-04',
        amount: '$300.00',
        status: 'Pending',
        paymentMethod: "Razor pay"
    },
    {
        orderId: 'ORD-1005',
        placed: '2025-08-05',
        amount: '$99.99',
        status: 'Pending',
        paymentMethod: "Razor pay"
    },
    {
        orderId: 'ORD-1006',
        placed: '2025-08-06',
        amount: '$180.00',
        status: 'Pending Payment',
        paymentMethod: "Razor pay"
    },
    {
        orderId: 'ORD-1007',
        placed: '2025-08-07',
        amount: '$220.00',
        status: 'Confirmed',
        paymentMethod: "Razor pay"
    },
    {
        orderId: 'ORD-1008',
        placed: '2025-08-08',
        amount: '$145.75',
        status: 'Pending',
        paymentMethod: "Razor pay"
    },
    {
        orderId: 'ORD-1009',
        placed: '2025-08-09',
        amount: '$80.00',
        status: 'Cancelled',
        paymentMethod: "Razor pay"
    },
    {
        orderId: 'ORD-1010',
        placed: '2025-08-10',
        amount: '$55.20',
        status: 'Pending Payment',
        paymentMethod: "Razor pay"
    },
    {
        orderId: 'ORD-1011',
        placed: '2025-08-11',
        amount: '$410.00',
        status: 'Confirmed',
        paymentMethod: "Razor pay"
    },
];

const orderStatusOptions = [
    { value: 'all', label: 'Select All' },
    { value: 'pending_payment', label: 'Pending Payment' },
    { value: 'Confirmed', label: 'Confirmed' },
    { value: 'Assginee', label: 'Assginee' },
    { value: 'Picked', label: 'Picked' },
    { value: 'Shipped', label: 'Shipped' },
    { value: 'Out', label: 'Out' },
    { value: 'Delivered', label: 'Delivered' },
    { value: 'Return', label: 'Return' },
    { value: 'Cancelled', label: 'Cancelled' },
]

const paymentTypeOptions = [
    { value: 'all', label: 'Select All' },
    { value: 'pending_payment', label: 'POD(Payment on Delivery)' },
    { value: 'Confirmed', label: 'Confirmed' },
]


const SalesReport = () => {
    const [showFilter, setShowFilter] = useState(false);

    // table states
    const [sortColumn, setSortColumn] = useState("");
    const [sortDirection, setSortDirection] = useState("");
    const [page, setPage] = useState(1);
    const [pending, setPending] = useState(false);
    const [pageSize, setPageSize] = useState(5);
    // +---------------------+

    return (
        <>
            <h3 className=" mb-4">Sales Report</h3>
            <div className="outlet-container">
                <div className="d-flex justify-content-end mb-3">
                    
                    <div className="d-flex gap-2 align-items-center">
                        <Button icon={<i class="bi bi-funnel-fill"></i>} label={"Filter"} onClick={()=>setShowFilter(prev=>!prev)} />
                        <Button type={"primary"} icon={<i class="bi bi-file-earmark-spreadsheet"></i>} label={"Export"} />
                    </div>
                </div>

                {showFilter &&
                    <div className="row mt-4 mb-3">
                        <div className="col-3"><SelectCustom options={orderStatusOptions} label={"Order Status"} /></div>
                        <div className="col-3"><DateInput label={"Date From"} /></div>
                        <div className="col-3"><DateInput label={"Date To"} /></div>
                        <div className="col-3"><SelectCustom options={paymentTypeOptions} label={"Payment Type"} /></div>                        
                    </div>}

                <DataTableCustom                    
                    _tblColumns={columns}
                    _rowData={data}
                    pageSize={pageSize}
                    setPageSize={setPageSize}
                    setPage={setPage}
                    setSortColumn={setSortColumn}
                    setSortDirection={setSortDirection}
                    pending={pending}
                    setPending={setPending}
                />
            </div>


        </>
    )
}
export default SalesReport