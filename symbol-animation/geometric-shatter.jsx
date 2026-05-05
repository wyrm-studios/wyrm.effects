// Geometric Shatter & Reconstruct - wyrm.effects
// Explodes a shape into fragments and magnetically snaps back
// High-end intro effect for logos and symbols
// Usage: Select a Shape Layer and run

{
    app.beginUndoGroup("Geometric Shatter & Reconstruct");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var layers = comp.selectedLayers;
        if (layers.length === 0) {
            alert("Select a Shape Layer to shatter");
        } else {
            var original = layers[0];
            original.enabled = false; // Hide original
            
            var fragments = 6;
            var radius = 300;
            
            for (var i = 0; i < fragments; i++) {
                var frag = original.duplicate();
                frag.enabled = true;
                frag.name = "Fragment " + (i + 1);
                
                // Calculate position in circle
                var angle = (i / fragments) * Math.PI * 2;
                var posX = Math.cos(angle) * radius;
                var posY = Math.sin(angle) * radius;
                
                // Animate Position (Explode -> Center)
                var posProp = frag.property("Transform").property("Position");
                posProp.setValueAtTime(comp.displayStart, [posX, posY]); // Start scattered
                posProp.setValueAtTime(comp.displayStart + 1.5, [0, 0]); // Snap to center
                
                // Add Elastic Ease to Position (Manual keyframes for snap)
                posProp.setValueAtTime(comp.displayStart + 1.2, [posX * 0.1, posY * 0.1]); // Overshoot center
                posProp.setValueAtTime(comp.displayStart + 1.5, [0, 0]);
                
                // Animate Scale (Small -> Big)
                var scaleProp = frag.property("Transform").property("Scale");
                scaleProp.setValueAtTime(comp.displayStart, [0, 0]);
                scaleProp.setValueAtTime(comp.displayStart + 1, [100, 100]);
                
                // Animate Rotation (Spin while moving)
                var rotProp = frag.property("Transform").property("Rotation");
                rotProp.setValueAtTime(comp.displayStart, i * 45);
                rotProp.setValueAtTime(comp.displayStart + 1.5, 0);
                
                // Change Color slightly for variety
                var contents = frag.property("ADBE Root Vectors Group").property("ADBE Vectors Group");
                try {
                    var fill = contents.addProperty("ADBE Vector Graphic - Fill");
                    var hue = i / fragments;
                    fill.property("ADBE Vector Fill Color").setValue([hue, 0.5, 1 - hue]);
                } catch(e) {}
            }
            
            alert("Shatter & Reconstruct applied!\n6 fragments snap together");
        }
    }
    app.endUndoGroup();
}