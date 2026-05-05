// Glitch Slice Transition - wyrm.effects
// Digital channel offset + slice displacement + hold frames
// Premium cyberpunk/tech transition
// Usage: Select 2 layers (A -> B)

{
    app.beginUndoGroup("Glitch Slice Transition");
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) { alert("Open a composition first"); }
    else {
        var layers = comp.selectedLayers;
        if (layers.length !== 2) { alert("Select exactly 2 layers"); }
        else {
            var layerA = layers[0];
            var layerB = layers[1];
            var t = comp.displayStart;
            var dur = 0.4;

            // Duplicate for RGB channels
            var redA = layerA.duplicate(); redA.name = "A_Red";
            var blueA = layerA.duplicate(); blueA.name = "A_Blue";
            var redB = layerB.duplicate(); redB.name = "B_Red";
            var blueB = layerB.duplicate(); blueB.name = "B_Blue";

            // Channel Isolation
            function addChannelIsolate(layer, r, g, b) {
                var compEffect = layer.property("ADBE Effect Parade").addProperty("ADBE CC Composite");
                compEffect.property("ADBE CC Composite Red").setValue(r);
                compEffect.property("ADBE CC Composite Green").setValue(g);
                compEffect.property("ADBE CC Composite Blue").setValue(b);
                layer.property("ADBE Blend Mode").setValue(22); // Add
            }
            addChannelIsolate(redA, 100, 0, 0);
            addChannelIsolate(blueA, 0, 0, 100);
            addChannelIsolate(redB, 100, 0, 0);
            addChannelIsolate(blueB, 0, 0, 100);

            // Position Offset Animation
            function animateGlitch(layer, xOffset) {
                var pos = layer.property("Position");
                pos.setValueAtTime(t, pos.value);
                pos.setValueAtTime(t + 0.1, [pos.value[0] + xOffset, pos.value[1]]);
                pos.setValueAtTime(t + 0.15, [pos.value[0] - xOffset * 0.5, pos.value[1]]);
                pos.setValueAtTime(t + 0.2, pos.value);
            }
            animateGlitch(redA, 30);
            animateGlitch(blueA, -30);
            animateGlitch(redB, 30);
            animateGlitch(blueB, -30);

            // Displacement Map for Slice Effect
            var dispA = layerA.property("ADBE Effect Parade").addProperty("ADBE Displacement Map");
            dispA.property("ADBE Displacement Map Layer").setValue(layerA);
            dispA.property("ADBE Displacement Map Use For").setValue(2); // Luminance
            dispA.property("ADBE Displacement Map Horizontal").setValue(3);
            dispA.property("ADBE Displacement Map Max Horizontal").setValueAtTime(t, 0);
            dispA.property("ADBE Displacement Map Max Horizontal").setValueAtTime(t + 0.1, 50);
            dispA.property("ADBE Displacement Map Max Horizontal").setValueAtTime(t + 0.2, 0);

            // Opacity Crossfade
            layerA.property("Opacity").setValueAtTime(t + 0.2, 0);
            layerB.property("Opacity").setValueAtTime(t, 0);
            layerB.property("Opacity").setValueAtTime(t + 0.2, 100);

            alert("Glitch Slice Transition applied!\nRGB split + displacement slices.");
        }
    }
    app.endUndoGroup();
}