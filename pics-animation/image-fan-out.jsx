// Image Fan Out - wyrm.effects
// Images stack in center, then fan out into an arc
// Usage: Select images and run

{
    app.beginUndoGroup("Image Fan Out");
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) { alert("Open a composition first"); }
    else {
        var layers = comp.selectedLayers;
        if (layers.length < 2) { alert("Select at least 2 images"); }
        else {
            var centerX = comp.width / 2;
            var centerY = comp.height / 2;
            var radius = 500;
            var startAngle = -45;
            var endAngle = 45;
            var angleRange = endAngle - startAngle;

            var easeIn = new KeyframeEase(0.33, 70);
            var easeOut = new KeyframeEase(0.33, 70);

            for (var i = 0; i < layers.length; i++) {
                var layer = layers[i];
                var t = 0.5 + (i * 0.1); // Stagger start time
                
                // Calculate Angle
                var angleDeg = startAngle + (i / (layers.length - 1)) * angleRange;
                var angleRad = angleDeg * (Math.PI / 180);
                var endX = centerX + radius * Math.cos(angleRad - Math.PI/2);
                var endY = centerY + radius * Math.sin(angleRad - Math.PI/2);

                // Position Animation
                var posProp = layer.property("Position");
                posProp.setValueAtTime(t - 0.4, [centerX, centerY]); // Start Stack
                posProp.setValueAtTime(t, [endX, endY]); // End Fan
                posProp.setTemporalEaseAtKey(1, [easeIn, easeIn], [easeOut, easeOut]);
                posProp.setTemporalEaseAtKey(2, [easeIn, easeIn], [easeOut, easeOut]);

                // Rotation (Face center? No, just rotate with fan)
                var rotProp = layer.property("Rotation");
                rotProp.setValueAtTime(t - 0.4, 0);
                rotProp.setValueAtTime(t, angleDeg);
                rotProp.setTemporalEaseAtKey(1, [easeIn], [easeOut]);
                rotProp.setTemporalEaseAtKey(2, [easeIn], [easeOut]);

                // Scale
                var scaleProp = layer.property("Scale");
                scaleProp.setValueAtTime(t - 0.4, [80, 80]);
                scaleProp.setValueAtTime(t, [100, 100]);
                scaleProp.setTemporalEaseAtKey(1, [easeIn, easeIn], [easeOut, easeOut]);
                scaleProp.setTemporalEaseAtKey(2, [easeIn, easeIn], [easeOut, easeOut]);
            }
            alert("Fan Out Created!\nImages spread from a stack.");
        }
    }
    app.endUndoGroup();
}