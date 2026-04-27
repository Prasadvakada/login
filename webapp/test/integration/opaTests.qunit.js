/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["com/sap/login/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
