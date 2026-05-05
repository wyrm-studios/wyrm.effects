// Light Sweep Reveal - wyrm.effects
// Cinematic light beam passes through, revealing next clip
// Uses CC Light Sweep + glow stack + bloom
// Usage: Select 2 layers (A -> B)

{
    app.beginUndoGroup("Light Sweep Reveal");
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) { alert("Open a composition first"); }
    else {
        var layers = comp.selectedLayers;
        if (layers.length !== 2) { alert("Select exactly 2 layers"); }
        else {
            var layerA = layers[0];
            var layerB = layers[1];
            var t = comp.displayStart;
            var dur = 0.7;

            // Light Sweep on Adjustment Layer
            var sweepAdj = comp.layers.addSolid([0, 0, 0], "Light Sweep", comp.width, comp.height, comp.frameDuration, comp.duration);
            sweepAdj.moveBefore(layerA);
            var sweepEffect = sweepAdj.property("ADBE Effect Parade").addProperty("ADBE CC Light Sweep");
            sweepEffect.property("ADBE CC Light Sweep Center").setValue([-100, comp.height/2]);
            sweepEffect.property("ADBE CC Light Sweep Direction").setValue(0);
            sweepEffect.property("ADBE CC Light Sweep Width").setValue(30);
            sweepEffect.property("ADBE CC Light Sweep Sweep Intensity").setValue(2.5);
            sweepEffect.property("ADBE CC Light Sweep Edge Sharpness").setValue(0.6);
            
            // Animate center
            var centerProp = sweepEffect.property("ADBE CC Light Sweep Center");
            centerProp.setValueAtTime(t, [-100, comp.height/2]);
            centerProp.setValueAtTime(t + dur, [comp.width + 100, comp.height/2]);

            // Glow Stack
            var glow1 = sweepAdj.property("ADBE Effect Parade").addProperty("ADBE Glow");
            glow1.property("ADBE Glow Threshold").setValue(60);
            glow1.property("ADBE Glow Radius").setValue(40);
            glow1.property("ADBE Glow Intensity").setValue(1.8);

            var glow2 = sweepAdj.property("ADBE Effect Parade").addProperty("ADBE Glow");
            glow2.property("ADBE Glow Threshold").setValue(80);
            glow2.property("ADBE Glow Radius").setValue(80);
            glow2.property("ADBE Glow Intensity").setValue(1.2);

            sweepAdj.property("ADBE Blend Mode").setValue(22); // Add

            // Crossfade layers
            layerA.property("Opacity").setValueAtTime(t + dur * 0.4, 100);
            layerA.property("Opacity").setValueAtTime(t + dur, 0);
            layerB.property("Opacity").setValueAtTime(t, 0);
            layerB.property("Opacity").setValueAtTime(t + dur * 0.5, 100);

            alert("Light Sweep Reveal applied!\nCinematic beam transition.");
        }
    }
    app.endUndoGroup();
}