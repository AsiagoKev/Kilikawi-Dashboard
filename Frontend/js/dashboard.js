/* PAGE NAVIGATION */
function showSection(id){

    document.querySelectorAll(".page")
    .forEach(page => page.classList.add("hidden"));

    document.getElementById(id)
    .classList.remove("hidden");
}

/* LOGOUT */
function logout(){
    window.location.href="login.html";
}

/* FETCH DASHBOARD DATA */
async function fetchLatest(){

    const response = await fetch(
        "http://localhost:3000/api/latest"
    );

    const data = await response.json();

    document.getElementById("battery").innerText =
        data.battery + "%";

    document.getElementById("tool").innerText =
        data.tool;

    document.getElementById("power").innerText =
        data.power + "W";

    document.getElementById("throttle").innerText =
        data.throttle_mode;
}

fetchLatest();
setInterval(fetchLatest,3000);

/* HISTORY CHART */
async function loadCharts(){

    const response = await fetch(
        "http://localhost:3000/api/history"
    );

    const history = await response.json();

    const labels = history.map(
        item => item.id
    );

    const powerData = history.map(
        item => item.power
    );

    new Chart(
        document.getElementById("historyChart"),
        {
            type:'line',
            data:{
                labels:labels,
                datasets:[{
                    label:'Power History',
                    data:powerData
                }]
            }
        }
    );

    new Chart(
        document.getElementById("toolChart"),
        {
            type:'bar',
            data:{
                labels:labels,
                datasets:[{
                    label:'Tool Power',
                    data:powerData
                }]
            }
        }
    );
}

loadCharts();

/* CSV DOWNLOAD */
function downloadCSV(){

    let csv =
`Metric,Value
Battery,84
Tool,Sheller
Power,220
Throttle,Forward`;

    const blob = new Blob([csv],
        {type:"text/csv"});

    const url =
        window.URL.createObjectURL(blob);

    const a =
        document.createElement("a");

    a.href = url;
    a.download = "report.csv";
    a.click();
}