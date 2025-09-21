import { useEffect, useState } from "react";
import Button from "../../components/common/Button";
import SelectCustom from "../../components/common/selectCustom";
import DataTableCustom from "../../components/common/DataTableCustom";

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

// const paymentTypeOptions = [
//     { value: 'all', label: 'Select All' },
//     { value: 'pending_payment', label: 'POD(Payment on Delivery)' },
//     { value: 'Confirmed', label: 'Confirmed' },
// ]
const mostPopularOptions = [
    { value: 'yes', label: 'Yes' },
    { value: 'no', label: 'No' },
]
const productTypeOptions = [
    { value: 'Variant', label: 'Variant' },
    { value: 'simple', label: 'Simple' },
]

const columns = [
    { name: 'Product Name', selector: row => row.productName, sortable: true },
    { name: 'Category Name', selector: row => row.categoryName, sortable: true },
    { name: 'Sub Category Name', selector: row => row.subCategoryName, sortable: true },
    { name: 'Selling Price', selector: row => row.sellingPrice, sortable: true },
    { name: 'Discount Price', selector: row => row.discountPrice, sortable: true },
    { name: 'Product Type', selector: row => row.productType, sortable: true },
    { name: 'Stock', selector: row => row.stock, sortable: true },
    // { name: 'Stock', selector: row => row.stock, sortable: true},
    // { name: 'Stock', selector: row => row.stock, sortable: true},
];

const data = [
    {
        productName: 'Chat Masala',
        categoryName: 'Masala Powder',
        subCategoryName: "Masala's",
        sellingPrice: '₹10.00',
        discountPrice: '',
        productType: 'Simple',
        stock: '50 pcs',
    },
    {
        productName: 'Garam Masala',
        categoryName: 'Masala Powder',
        subCategoryName: "Masala's",
        sellingPrice: '₹20.00',
        discountPrice: '₹18.00',
        productType: 'Simple',
        stock: '120 pcs',
    },
    {
        productName: 'Biryani Masala',
        categoryName: 'Masala Powder',
        subCategoryName: 'Spices Mix',
        sellingPrice: '₹25.00',
        discountPrice: '₹22.00',
        productType: 'Simple',
        stock: '80 pcs',
    },
    {
        productName: 'Black Pepper Powder',
        categoryName: 'Masala Powder',
        subCategoryName: 'Spices',
        sellingPrice: '₹15.00',
        discountPrice: '₹13.50',
        productType: 'Simple',
        stock: '60 pcs',
    },
    {
        productName: 'Coriander Powder',
        categoryName: 'Masala Powder',
        subCategoryName: 'Ground Spices',
        sellingPrice: '₹12.00',
        discountPrice: '',
        productType: 'Simple',
        stock: '200 pcs',
    },
    {
        productName: 'Turmeric Powder',
        categoryName: 'Masala Powder',
        subCategoryName: 'Ground Spices',
        sellingPrice: '₹14.00',
        discountPrice: '₹12.00',
        productType: 'Simple',
        stock: '150 pcs',
    },
    {
        productName: 'Red Chili Powder',
        categoryName: 'Masala Powder',
        subCategoryName: 'Spices',
        sellingPrice: '₹18.00',
        discountPrice: '',
        productType: 'Simple',
        stock: '100 pcs',
    },
    {
        productName: 'Cumin Powder',
        categoryName: 'Masala Powder',
        subCategoryName: 'Ground Spices',
        sellingPrice: '₹16.00',
        discountPrice: '₹14.00',
        productType: 'Simple',
        stock: '75 pcs',
    },
    {
        productName: 'Chaat Mix Masala',
        categoryName: 'Masala Powder',
        subCategoryName: 'Mixes',
        sellingPrice: '₹22.00',
        discountPrice: '',
        productType: 'Simple',
        stock: '45 pcs',
    },
    {
        productName: 'Kitchen King Masala',
        categoryName: 'Masala Powder',
        subCategoryName: 'Blended Spices',
        sellingPrice: '₹30.00',
        discountPrice: '₹27.00',
        productType: 'Simple',
        stock: '90 pcs',
    },
];

const ProductReport = () => {
    const [showFilter, setShowFilter] = useState(false);

    // table states
    const [sortColumn, setSortColumn] = useState("");
    const [sortDirection, setSortDirection] = useState("");
    const [page, setPage] = useState(1);
    const [pending, setPending] = useState(false);
    const [pageSize, setPageSize] = useState(5);
        
    const [rows, setRows] = useState(data.slice((page - 1) * page, pageSize * page))
    console.log(page)
    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = page * pageSize;
        setRows(data.slice(start, end));
    }, [page, pageSize]);
    // +---------------------+
    return (
        <>
            <h3 className=" mb-4">Product Report</h3>
            <div className="outlet-container">
                <div className="d-flex justify-content-end mb-4">
                    <div className="d-flex gap-2 align-items-center">
                        <Button icon={<i class="bi bi-funnel-fill"></i>} label={"Filter"} onClick={() => setShowFilter(prev => !prev)} />
                        <Button type={"primary"} icon={<i class="bi bi-file-earmark-spreadsheet"></i>} label={"Export"} />
                    </div>
                </div>

                {showFilter &&
                    <div className="row my-4">
                        <div className="col-3 pe-1"><SelectCustom options={orderStatusOptions} label={"Category"} /></div>
                        <div className="col-3 px-1"><SelectCustom options={orderStatusOptions} label={"Sub Category"} /></div>
                        <div className="col-2 px-1"><SelectCustom options={mostPopularOptions} label={"Most Popular"} /></div>
                        <div className="col-2 px-1"><SelectCustom options={productTypeOptions} label={"Product Type"} /></div>
                        <div className="col-2 ps-1"><SelectCustom options={mostPopularOptions} label={"Unlock Product"} /></div>
                    </div>}

                <DataTableCustom
                    _tblColumns={columns}
                    _rowData={rows}
                    pageSize={pageSize}
                    setPageSize={setPageSize}
                    setPage={setPage}
                    page={page}
                    setSortColumn={setSortColumn}
                    setSortDirection={setSortDirection}
                    pending={pending}
                    setPending={setPending}
                />
            </div>
        </>
    )
}
export default ProductReport