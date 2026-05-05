// Depth Zoom Transition - wyrm.effects
// Simulated 3D camera zoom through layer A into layer B
// Uses radial blur, scale overshoot, and parallax offset
// Usage: Select 2 layers (A -> B)

{
    app.beginUndoGroup("Depth Zoom Transition");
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

            var easeIn = new KeyframeEase(0.2, 55);
            var easeOut = new KeyframeEase(0.2, 55);

            // LAYER A: Zoom Out + Blur
            var scaleA = layerA.property("Scale");
            scaleA.setValueAtTime(t, [100, 100]);
            scaleA.setValueAtTime(t + dur, [250, 250]);
            scaleA.setTemporalEaseAtKey(1, [easeIn, easeIn], [easeOut, easeOut]);
            scaleA.setTemporalEaseAtKey(2, [easeIn, easeIn], [easeOut, easeOut]);

            var blurA = layerA.property("ADBE Effect Parade").addProperty("ADBE CC Radial Fast Blur");
            blurA.property("ADBE CC Radial Fast Blur Blurriness").setValueAtTime(t, 0);
            blurA.property("ADBE CC Radial Fast Blur Blurriness").setValueAtTime(t + dur * 0.6, 80);
            blurA.property("ADBE CC Radial Fast Blur Type").setValue(2); // Zoom

            var opA = layerA.property("Opacity");
            opA.setValueAtTime(t, 100);
            opA.setValueAtTime(t + dur * 0.7, 0);

            // LAYER B: Zoom In from Blur
            var scaleB = layerB.property("Scale");
            scaleB.setValueAtTime(t, [300, 300]);
            scaleB.setValueAtTime(t + dur, [100, 100]);
            scaleB.setTemporalEaseAtKey(1, [easeIn, easeIn], [easeOut, easeOut]);
            scaleB.setTemporalEaseAtKey(2, [easeIn, easeIn], [easeOut, easeOut]);

            var blurB = layerB.property("ADBE Effect Parade").addProperty("ADBE CC Radial Fast Blur");
            blurB.property("ADBE CC Radial Fast Blur Blurriness").setValueAtTime(t, 100);
            blurB.property("ADBE CC Radial Fast Blur Blurriness").setValueAtTime(t + dur * 0.3, 0);

            var opB = layerB.property("Opacity");
            opB.setValueAtTime(t, 0);
            opB.setValueAtTime(t + dur * 0.3, 100);

            // Parallax Offset for Depth Illusion
            var posB = layerB.property("Position");
            posB.setValueAtTime(t, [comp.width/2 - 50, comp.height/2 + 30]);
            posB.setValueAtTime(t + dur, [comp.width/2, comp.height/2]);
            posB.setTemporalEaseAtKey(1, [easeIn, easeIn], [easeOut, easeOut]);
            posB.setTemporalEaseAtKey(2, [easeIn, easeIn], [easeOut, easeOut]);

            alert("Depth Zoom Transition applied!\nSimulated 3D camera fly-through.");
        }
    }
    app.endUndoGroup();
}