// Velocity Match Cut - wyrm.effects
// Seamlessly blends two clips by matching motion direction & speed
// Uses directional blur, position overshoot, and crossfade
// Usage: Select 2 layers (Layer 1 = Outgoing, Layer 2 = Incoming)

{
    app.beginUndoGroup("Velocity Match Cut");
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) { alert("Open a composition first"); }
    else {
        var layers = comp.selectedLayers;
        if (layers.length !== 2) { alert("Select exactly 2 layers for A->B transition"); }
        else {
            var outLayer = layers[0];
            var inLayer = layers[1];
            var startTime = comp.displayStart;
            var duration = 0.6;
            
            // Ease settings
            var easeIn = new KeyframeEase(0.25, 65);
            var easeOut = new KeyframeEase(0.25, 65);

            // OUTGOING LAYER ANIMATION
            var outPos = outLayer.property("Position");
            outPos.setValueAtTime(startTime, outPos.value);
            outPos.setValueAtTime(startTime + duration, [outPos.value[0] - 400, outPos.value[1]]); // Slide Left
            outPos.setTemporalEaseAtKey(1, [easeIn, easeIn], [easeOut, easeOut]);
            outPos.setTemporalEaseAtKey(2, [easeIn, easeIn], [easeOut, easeOut]);

            var outScale = outLayer.property("Scale");
            outScale.setValueAtTime(startTime, [100, 100]);
            outScale.setValueAtTime(startTime + duration, [115, 115]); // Slight zoom out
            outScale.setTemporalEaseAtKey(1, [easeIn, easeIn], [easeOut, easeOut]);
            outScale.setTemporalEaseAtKey(2, [easeIn, easeIn], [easeOut, easeOut]);

            var outBlur = outLayer.property("ADBE Effect Parade").addProperty("ADBE Directional Blur");
            outBlur.property("ADBE Directional Blur Direction").setValue(90); // Horizontal
            outBlur.property("ADBE Directional Blur Blur Length").setValueAtTime(startTime, 0);
            outBlur.property("ADBE Directional Blur Blur Length").setValueAtTime(startTime + 0.2, 45);
            outBlur.property("ADBE Directional Blur Blur Length").setValueAtTime(startTime + duration, 0);

            var outOp = outLayer.property("Opacity");
            outOp.setValueAtTime(startTime, 100);
            outOp.setValueAtTime(startTime + duration * 0.6, 100);
            outOp.setValueAtTime(startTime + duration, 0);
            outOp.setTemporalEaseAtKey(2, [easeIn], [easeOut]);
            outOp.setTemporalEaseAtKey(3, [easeIn], [easeOut]);

            // INCOMING LAYER ANIMATION
            var inPos = inLayer.property("Position");
            inPos.setValueAtTime(startTime, [inLayer.property("Position").value[0] + 400, inLayer.property("Position").value[1]]);
            inPos.setValueAtTime(startTime + duration, inLayer.property("Position").value);
            inPos.setTemporalEaseAtKey(1, [easeIn, easeIn], [easeOut, easeOut]);
            inPos.setTemporalEaseAtKey(2, [easeIn, easeIn], [easeOut, easeOut]);

            var inScale = inLayer.property("Scale");
            inScale.setValueAtTime(startTime, [115, 115]);
            inScale.setValueAtTime(startTime + duration, [100, 100]);
            inScale.setTemporalEaseAtKey(1, [easeIn, easeIn], [easeOut, easeOut]);
            inScale.setTemporalEaseAtKey(2, [easeIn, easeIn], [easeOut, easeOut]);

            var inBlur = inLayer.property("ADBE Effect Parade").addProperty("ADBE Directional Blur");
            inBlur.property("ADBE Directional Blur Direction").setValue(90);
            inBlur.property("ADBE Directional Blur Blur Length").setValueAtTime(startTime, 45);
            inBlur.property("ADBE Directional Blur Blur Length").setValueAtTime(startTime + 0.2, 0);

            var inOp = inLayer.property("Opacity");
            inOp.setValueAtTime(startTime, 0);
            inOp.setValueAtTime(startTime + duration * 0.4, 0);
            inOp.setValueAtTime(startTime + duration, 100);
            inOp.setTemporalEaseAtKey(2, [easeIn], [easeOut]);
            inOp.setTemporalEaseAtKey(3, [easeIn], [easeOut]);

            alert("Velocity Match Cut applied!\nMomentum-driven seamless transition.");
        }
    }
    app.endUndoGroup();
}