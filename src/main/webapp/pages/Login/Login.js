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
    autoFillDemoUser();
};

// To support Demo Studio LaunchUp login
function autoFillDemoUser() {
    const loggedInUser = Page.Variables.loggedInUser.dataSet;

    if (loggedInUser.isAuthenticated) {
        const expectedUsername = getExpectedUsername(Page.pageParams.persona);
        if (expectedUsername === null) {
            Page.Actions.logoutAction.invoke();
        } else if (expectedUsername === loggedInUser.name) {
            Page.Actions.goToPage_Dashboard.invoke();
        } else {
            autoFillUserDetails();
        }
    } else {
        autoFillUserDetails();
    }
}

function autoFillUserDetails() {
    if (Page.pageParams.persona !== undefined) {
        switch (Page.pageParams.persona) {
            case 'salesHead':
                Page.Widgets.j_username.datavalue = 'sally.jones';
                Page.Widgets.j_password.datavalue = 'wavemaker';
                break;
            case 'salesRep':
                Page.Widgets.j_username.datavalue = 'amanda.brown';
                Page.Widgets.j_password.datavalue = 'wavemaker';
                break;
            default:
                // No matching persona, no autofill applied
                break;
        }
    }
}

function getExpectedUsername(persona) {
    switch (persona) {
        case 'salesHead': return 'sally.jones';
        case 'salesRep': return 'amanda.brown';
        default: return null;
    }
}
