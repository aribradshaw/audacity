/*
 * Audacity: A Digital Audio Editor
 */

var Navigation = require("steps/Navigation.js");
var Home = require("steps/Home.js");

var testCase = {
    name: "TC1.4: Modern and Music Workspaces",
    description:
        "Checks the toolbar control count in the Modern (default) and Music workspaces.",
    steps: [
        {
            name: "Close project (if opened) and go to home to start",
            func: function () {
                api.dispatcher.dispatch("file-close");
                Home.goToHome();
            },
        },
        {
            name: "Create new project",
            func: function () {
                Home.createNewProject();
                // The project page loads asynchronously, and querying a
                // navigation panel before it exists crashes the app
                api.testflow.sleep(2000);
            },
        },
        {
            name: "Count the toolbar items of the default (Modern) workspace",
            func: function () {
                Navigation.assertControlCount(
                    "PlaybackSection",
                    "PlaybackToolBar",
                    34,
                );
            },
        },
        {
            name: "Switch to the Music workspace and count the toolbar items",
            func: function () {
                api.dispatcher.dispatch(
                    "command://workspace/select?name=Music",
                );
                api.testflow.sleep(1500);
                Navigation.assertControlCount(
                    "PlaybackSection",
                    "PlaybackToolBar",
                    49,
                );
            },
        },
    ],
};

function main() {
    api.testflow.setInterval(1000);
    api.testflow.runTestCase(testCase);
}
