import {
Chart as ChartJS,
CategoryScale,
LinearScale,
PointElement,
LineElement,
Tooltip,
Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
CategoryScale,
LinearScale,
PointElement,
LineElement,
Tooltip,
Legend
);

function StatsGraph(){

const data = {
labels:["Jan","Feb","Mar","Apr","May","Jun"],
datasets:[
{
label:"Applications",
data:[20,45,30,60,40,70],
borderColor:"#6a3df0",
backgroundColor:"rgba(106,61,240,0.2)"
},
{
label:"Selected",
data:[10,20,18,35,28,40],
borderColor:"#34d399",
backgroundColor:"rgba(52,211,153,0.2)"
}
]
}

return <Line data={data}/>
}

export default StatsGraph;