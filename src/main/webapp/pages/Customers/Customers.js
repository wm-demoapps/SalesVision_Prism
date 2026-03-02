/*
 * Use App.getDependency for Dependency Injection
 * eg: var DialogService = App.getDependency('DialogService');
 */

/* perform any action on widgets/variables within this block */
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

Page.productsChange = function ($event, widget, newVal, oldVal) {
    let fullData = Page.Variables.allPolicyData.dataSet;
    Page.products = newVal;
    if (!newVal || newVal === "Select Value") {
        let random10 = fullData.sort(() => Math.random() - 0.5).slice(0, 10);
        Page.Variables.tableDataPolicyRenewals.setData(random10);
        return;
    }
    const filtered = fullData.filter(item => {
        const salesNumber = Number(item.Sales.replace(/[$,]/g, ""));
        return Page.products !== "Select Value" && Page.min !== undefined && Page.max !== undefined ? salesNumber >= Page.min && salesNumber <= Page.max && item["Products Name"] === Page.products : item["Products Name"] === Page.products;
    });
    Page.Variables.tableDataPolicyRenewals.setData(filtered);
};

Page.qrCustomerDetailsonSuccess = function (variable, data) {

};
Page.NoUIRangeSlider1Handlechange = function ($event, $data) {
    let fullData = Page.Variables.allPolicyData.dataSet;
    Page.products = Page.Widgets.products.datavalue;
    const numbers = $event.map(Number);

    Page.min = Math.min(...numbers);
    Page.max = Math.max(...numbers);
    const filtered = fullData.filter(item => {
        const salesNumber = Number(item.Sales.replace(/[$,]/g, ""));
        return Page.products != undefined && Page.products != "" && Page.products !== "Select Value" && Page.min !== undefined && Page.max !== undefined ? salesNumber >= Page.min && salesNumber <= Page.max && item["Products Name"] === Page.products : salesNumber >= Page.min && salesNumber <= Page.max;
    });

    Page.Variables.tableDataPolicyRenewals.setData(filtered);
};
