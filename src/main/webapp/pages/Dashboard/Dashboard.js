/*
 * Use App.getDependency for Dependency Injection
 * eg: var DialogService = App.getDependency('DialogService');
 */

/* perform any action on widgets/variables within this block */
var moment = App.importModule('moment');
Page.onReady = function () {
    /*
     * variables can be accessed through 'Page.Variables' property here
     * e.g. to get dataSet in a staticVariable named 'loggedInUser' use following script
     * Page.Variables.loggedInUser.getData()
     *
     * widgets can be accessed through 'Page.Widgets' property here
     * e.g. to get value of text widget named 'username' use following script
     * 'Page.Widgets.username.datavalue'
     */
};

Page.getLastMonthDate = function () {
    return moment().subtract(1, 'month').format('YYYY-MM-DD');
};
Page.reducer = ((sum, value) => sum + value.size);

Page.chart3Beforerender = function (widget, chartInstance) {
    var svg = d3.select('svg');
    svg.append("linearGradient")
        .attr("id", "temperature-gradient")
        .attr("gradientUnits", "userSpaceOnUse")
        .attr("x1", 0).attr("y1", 200)
        .attr("x2", 0).attr("y2", 100)
        .selectAll("stop")
        .data([{
            offset: "0%",
            color: "#2e5bff38"
        },
        {
            offset: "100%",
            color: "#005fa3c7"
        }
        ])
        .enter().append("stop")
        .attr("offset", function (d) {
            return d.offset;
        })
        .attr("stop-color", function (d) {
            return d.color;
        });
};

Page.WSGetLeadsDataonSuccess = function (variable, data) {
    App.Variables.getLeadsCount.setData({
        dataValue: data.totalSize
    });
};
Page.MyViewTeamViewSwitchChange = function ($event, widget, newVal, oldVal) {
    (newVal == "Team View") ? (Page.Widgets.containerTopPerformers.show = true) : (Page.Widgets.containerTopPerformers.show = false);
    (newVal == "My View") ? (Page.Widgets.containerDealStatus.show = true) : (Page.Widgets.containerDealStatus.show = false);
};
Page.QVGetSalesSumonBeforeUpdate = function (variable, inputData, options) {

}; Page.SalesVaronSuccess = function (variable, data) {
};
