// Liquid Gradient Fill Reveal - wyrm.effects
// Fills symbols with animated liquid noise using Track Mattes
// Creates a "filling up with water/energy" effect
// Usage: Select a Shape Layer (e.g., Circle, Star) and run

{
    app.beginUndoGroup("Liquid Gradient Fill");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var layers = comp.selectedLayers;
        if (layers.length === 0) {
            alert("Select a Shape Layer to fill");
        } else {
            var targetLayer = layers[0];
            
            // Create Liquid Solid
            var liquidSolid = comp.layers.addSolid([0, 0.5, 1], "Liquid Fill", comp.width, comp.height, comp.frameDuration, comp.duration);
            liquidSolid.moveAfter(targetLayer);
            
            // Add Turbulent Noise (Liquid texture)
            var noiseEffect = liquidSolid.property("ADBE Effect Parade").addProperty("ADBE Fractal Noise");
            noiseEffect.property("ADBE Fractal Noise Fractal Type").setValue(1); // Dynamic
            noiseEffect.property("ADBE Fractal Noise Noise Type").setValue(1); // Soft Linear
            noiseEffect.property("ADBE Fractal Noise Contrast").setValue(180);
            noiseEffect.property("ADBE Fractal Noise Brightness").setValue(-40);
            noiseEffect.property("ADBE Fractal Noise Evolution").setExpression("time * 100");
            
            // Add Linear Wipe (Fill animation)
            var wipeEffect = liquidSolid.property("ADBE Effect Parade").addProperty("ADBE Linear Wipe");
            wipeEffect.property("ADBE Linear Wipe Angle").setValue(-90); // Bottom to top
            wipeEffect.property("ADBE Linear Wipe Transition Completion").setValueAtTime(comp.displayStart, 100);
            wipeEffect.property("ADBE Linear Wipe Transition Completion").setValueAtTime(comp.displayStart + 2, 0);
            wipeEffect.property("ADBE Linear Wipe Feather").setValue(15);
            
            // Add Gradient Ramp (Color)
            var gradientEffect = liquidSolid.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
            gradientEffect.property("ADBE Gradient Ramp Start").setValue([0, comp.height]);
            gradientEffect.property("ADBE Gradient Ramp End").setValue([comp.width, 0]);
            gradientEffect.property("ADBE Gradient Ramp Colors").setValue(3); // Cyan to Purple
            
            // Set Track Matte (Alpha Matte)
            liquidSolid.property("ADBE Track Matte").setValue(1); // Alpha Matte
            
            // Add Stroke to original shape
            var contents = targetLayer.property("ADBE Root Vectors Group").property("ADBE Vectors Group");
            var stroke = contents.addProperty("ADBE Vector Graphic - Stroke");
            stroke.property("ADBE Vector Stroke Color").setValue([1, 1, 1]);
            stroke.property("ADBE Vector Stroke Width").setValue(6);
            
            alert("Liquid Fill applied!\nSymbol fills with animated liquid noise");
        }
    }
    app.endUndoGroup();
}