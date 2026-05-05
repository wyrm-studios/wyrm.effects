// Parallax Image Slide - wyrm.effects
// Images slide in from left at different speeds to create depth
// Usage: Select images and run

{
    app.beginUndoGroup("Parallax Image Slide");
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) { alert("Open a composition first"); }
    else {
        var layers = comp.selectedLayers;
        if (layers.length < 2) { alert("Select at least 2 images"); }
        else {
            var easeIn = new KeyframeEase(0.33, 70);
            var easeOut = new KeyframeEase(0.33, 70);
            var startX = -comp.width; // Offscreen left
            var endX = comp.width / 2;

            for (var i = 0; i < layers.length; i++) {
                var layer = layers[i];
                var t = 0.2 + (i * 0.15); // Stagger
                var speed = 0.4 + (i * 0.05); // Different durations for parallax feel
                var endY = (comp.height / 2) + ((i % 2 == 0) ? -100 : 100); // Alternate heights

                // Position
                var posProp = layer.property("Position");
                posProp.setValueAtTime(t, [startX, endY]);
                posProp.setValueAtTime(t + speed, [endX + (i*20), endY]); // Slight offset X
                posProp.setTemporalEaseAtKey(1, [easeIn, easeIn], [easeOut, easeOut]);
                posProp.setTemporalEaseAtKey(2, [easeIn, easeIn], [easeOut, easeOut]);

                // Scale (Zoom in slightly as it enters)
                var scaleProp = layer.property("Scale");
                scaleProp.setValueAtTime(t, [120, 120]);
                scaleProp.setValueAtTime(t + speed, [100, 100]);
                scaleProp.setTemporalEaseAtKey(1, [easeIn, easeIn], [easeOut, easeOut]);
                scaleProp.setTemporalEaseAtKey(2, [easeIn, easeIn], [easeOut, easeOut]);
            }
            alert("Parallax Slide Created!\nImages slide with depth variation.");
        }
    }
    app.endUndoGroup();
}