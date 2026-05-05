// Liquid Wipe Morph - wyrm.effects
// Organic, fluid transition using turbulent noise displacement
// Creates a "melting/water flow" reveal
// Usage: Select 2 layers (A -> B)

{
    app.beginUndoGroup("Liquid Wipe Morph");
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) { alert("Open a composition first"); }
    else {
        var layers = comp.selectedLayers;
        if (layers.length !== 2) { alert("Select exactly 2 layers"); }
        else {
            var layerA = layers[0];
            var layerB = layers[1];
            var t = comp.displayStart;
            var dur = 0.8;

            // Create Noise Matte
            var noiseMatte = comp.layers.addSolid([0.5, 0.5, 0.5], "Liquid Matte", comp.width, comp.height, comp.frameDuration, comp.duration);
            noiseMatte.moveBefore(layerA);
            var noiseEffect = noiseMatte.property("ADBE Effect Parade").addProperty("ADBE Fractal Noise");
            noiseEffect.property("ADBE Fractal Noise Fractal Type").setValue(1); // Dynamic
            noiseEffect.property("ADBE Fractal Noise Noise Type").setValue(1); // Soft Linear
            noiseEffect.property("ADBE Fractal Noise Contrast").setValue(150);
            noiseEffect.property("ADBE Fractal Noise Brightness").setValue(-30);
            noiseEffect.property("ADBE Fractal Noise Evolution").setExpression("time * 80");

            // Linear Wipe on Matte
            var wipe = noiseMatte.property("ADBE Effect Parade").addProperty("ADBE Linear Wipe");
            wipe.property("ADBE Linear Wipe Angle").setValue(-90);
            wipe.property("ADBE Linear Wipe Transition Completion").setValueAtTime(t, 100);
            wipe.property("ADBE Linear Wipe Transition Completion").setValueAtTime(t + dur, 0);
            wipe.property("ADBE Linear Wipe Feather").setValue(25);

            // Set Track Mattes
            layerA.property("ADBE Track Matte").setValue(2); // Luma Matte
            layerB.property("ADBE Track Matte").setValue(2);

            // Add Turbulent Displace to B for organic flow
            var turbB = layerB.property("ADBE Effect Parade").addProperty("ADBE Turbulent Displace");
            turbB.property("ADBE Turbulent Displace Amount").setValueAtTime(t, 60);
            turbB.property("ADBE Turbulent Displace Amount").setValueAtTime(t + dur * 0.5, 0);
            turbB.property("ADBE Turbulent Displace Size").setValue(20);

            // Opacity blend
            layerA.property("Opacity").setValueAtTime(t + dur * 0.3, 100);
            layerA.property("Opacity").setValueAtTime(t + dur, 0);
            layerB.property("Opacity").setValueAtTime(t, 0);
            layerB.property("Opacity").setValueAtTime(t + dur * 0.5, 100);

            alert("Liquid Wipe Morph applied!\nNoise-driven organic reveal.");
        }
    }
    app.endUndoGroup();
}