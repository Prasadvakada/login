sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("com.sap.login.controller.View1", {

        onInit: function () {
            // Setup local data for the Table inside the Dialog
            var oData = {
                results: [
                    { id: "WO-9920", desc: "Turbine Inspection", status: "In Progress" },
                    { id: "WO-9921", desc: "Oil Leakage Check", status: "Urgent" },
                    { id: "WO-9922", desc: "Belt Replacement", status: "Completed" },
                    { id: "WO-9923", desc: "Sensor Calibration", status: "Pending" }
                ]
            };
            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel, "taskModel");
        },

        /**
         * Navigation: Login to Dashboard
         */
        onLoginPress: function () {
            var sUser = this.byId("userInput").getValue();
            var sPass = this.byId("passInput").getValue();

            if (sUser && sPass) {
                // Get the App container and navigate to the details page
                var oApp = this.byId("myApp");
                oApp.to(this.byId("detailsPage"));
                
                MessageToast.show("Welcome, " + sUser);
            } 
            else {
                MessageToast.show("Please enter Employee ID and Password");
            }
        },

        /**
         * Navigation: Back to Login
         */
        onLogout: function () {
            var oApp = this.byId("myApp");
            oApp.back();
            
            // Clear password field for security
            this.byId("passInput").setValue("");
            MessageToast.show("Logged out successfully");
        },

        /**
         * Opens the Dialog when a Tile is pressed
         */
        onTilePress: function (oEvent) {
            var sTileTitle = oEvent.getSource().getHeader();
            var oDialog = this.byId("dataDialog");

            if (oDialog) {
                oDialog.setTitle(sTileTitle + " Details");
                oDialog.open();
            }
        },

        /**
         * Closes the Dialog
         */
        onCloseDialog: function () {
            this.byId("dataDialog").close();
        }

    });
});