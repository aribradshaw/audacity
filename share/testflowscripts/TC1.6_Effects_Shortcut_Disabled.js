/*
 * Audacity: A Digital Audio Editor
 */

var Home = require("steps/Home.js")
var Shortcut = require("steps/Shortcut.js")

var testCase = {
    name: "TC1.6: Real Time Effects Shortcut ignored without a project",
    description: "Pressing E on the home page must not toggle the effects panel",
    steps: [
        {
            name: "Close project (if opened) and go to home to start", func: function () {
                api.dispatcher.dispatch("file-close")
                Home.goToHome()
            }
        },
        {
            name: "Press E on the home page", func: function () {
                Shortcut.openEffects()
                api.testflow.sleep(500)
            }
        },
        {
            name: "Create new project and check the panel is in its default state", func: function () {
                Home.createNewProject()
                // The project page loads asynchronously, and querying a
                // navigation panel before it exists crashes the app
                api.testflow.sleep(2000)

                // The panel is visible by default; had the earlier key press
                // wrongly toggled the setting, it would now be hidden.
                // When the panel is visible, its navigation controls report
                // enabled=false (and enabled=true when hidden).
                var controls = api.navigation.controls("AddNewTrackSection", "RealtimeEffectsSectionPanel")
                for (var i = 0; i < controls.length; i++) {
                    if (controls[i].enabled) {
                        api.testflow.error("Effects panel is hidden: pressing E outside a project toggled it")
                        return
                    }
                }
            }
        },
    ]
}

function main() {
    api.testflow.setInterval(1000)
    api.testflow.runTestCase(testCase)
}
