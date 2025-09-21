import AreaChartCMN from "../../components/common/areaChart"
import PieChartCMN from "../../components/common/pieChart"

const SalesAnalytics = ()=>{
    return(
    <div className="row row-gap-3">        
        <div className="col-12 col-xl-8 "><AreaChartCMN/></div>
        <div className="col-12 col-xl-4"><PieChartCMN/></div>        
    </div>
    )
}
export default SalesAnalytics