// Kinetic Icon Bounce (UI Style) - wyrm.effects
// Premium elastic scale and rotation for UI interactions
// Perfect for app icons, buttons, and micro-interactions
// Usage: Select a Shape Layer (Icon) and run

{
    app.beginUndoGroup("Kinetic Icon Bounce");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var layers = comp.selectedLayers;
        if (layers.length === 0) {
            alert("Select a Shape Layer (Icon)");
        } else {
            for (var i = 0; i < layers.length; i++) {
                var layer = layers[i];
                var t = comp.displayStart + (i * 0.1);
                
                // Scale Animation (Elastic Pop)
                var scaleProp = layer.property("Transform").property("Scale");
                scaleProp.setValueAtTime(t, [0, 0]);
                scaleProp.setValueAtTime(t + 0.2, [120, 120]); // Big overshoot
                scaleProp.setValueAtTime(t + 0.35, [90, 90]);  // Undershoot
                scaleProp.setValueAtTime(t + 0.45, [105, 105]); // Small overshoot
                scaleProp.setValueAtTime(t + 0.5, [100, 100]); // Settle
                
                // Rotation Animation (Twist)
                var rotProp = layer.property("Transform").property("Rotation");
                rotProp.setValueAtTime(t, -45);
                rotProp.setValueAtTime(t + 0.2, 15);
                rotProp.setValueAtTime(t + 0.35, -5);
                rotProp.setValueAtTime(t + 0.45, 0);
                
                // Position Animation (Drop)
                var posProp = layer.property("Transform").property("Position");
                var originalPos = posProp.value;
                posProp.setValueAtTime(t, [originalPos[0], originalPos[1] - 100]); // Start high
                posProp.setValueAtTime(t + 0.2, [originalPos[0], originalPos[1] + 20]); // Bounce down
                posProp.setValueAtTime(t + 0.35, [originalPos[0], originalPos[1] - 10]); // Bounce up
                posProp.setValueAtTime(t + 0.5, originalPos); // Settle
            }
            alert("Kinetic Icon Bounce applied!\nElastic UI style animation");
        }
    }
    app.endUndoGroup();
}