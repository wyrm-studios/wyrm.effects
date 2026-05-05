// Cinematic Ken Burns - wyrm.effects
// Slow, premium Zoom and Pan (Parallax)
// Usage: Select images and run

{
    app.beginUndoGroup("Cinematic Ken Burns");
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) { alert("Open a composition first"); }
    else {
        var layers = comp.selectedLayers;
        if (layers.length == 0) { alert("Select images"); }
        else {
            var duration = 4; // Duration of animation
            
            for (var i = 0; i < layers.length; i++) {
                var layer = layers[i];
                var t = i * 0.5; // Overlap
                
                // Scale (Slow Zoom In)
                var scaleProp = layer.property("Scale");
                scaleProp.setValueAtTime(t, [100, 100]);
                scaleProp.setValueAtTime(t + duration, [115, 115]);
                
                // Position (Slow Drift)
                var posProp = layer.property("Position");
                var endX = (comp.width / 2) + ((i % 2 == 0) ? 50 : -50);
                var endY = (comp.height / 2) + ((i % 3 == 0) ? 30 : -30);
                
                posProp.setValueAtTime(t, [comp.width/2, comp.height/2]);
                posProp.setValueAtTime(t + duration, [endX, endY]);
            }
            alert("Cinematic Ken Burns Applied!\nSlow zoom and pan animation.");
        }
    }
    app.endUndoGroup();
}