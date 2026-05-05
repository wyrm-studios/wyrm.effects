// Mosaic Grid Reveal - wyrm.effects
// Arranges images in a 3-column grid and pops them in
// Usage: Select images and run

{
    app.beginUndoGroup("Mosaic Grid Reveal");
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) { alert("Open a composition first"); }
    else {
        var layers = comp.selectedLayers;
        if (layers.length == 0) { alert("Select images"); }
        else {
            var cols = 3;
            var spacingX = 300;
            var spacingY = 250;
            var easeIn = new KeyframeEase(0.2, 60); // Snappy ease
            var easeOut = new KeyframeEase(0.2, 60);

            for (var i = 0; i < layers.length; i++) {
                var layer = layers[i];
                var t = 0.1 + (i * 0.1); // Stagger
                
                var col = i % cols;
                var row = Math.floor(i / cols);
                
                // Center the grid
                var totalWidth = (Math.min(layers.length, cols) - 1) * spacingX;
                var startX = (comp.width / 2) - (totalWidth / 2);
                var endX = startX + (col * spacingX);
                var endY = (comp.height / 2) - 100 + (row * spacingY);

                // Position
                var posProp = layer.property("Position");
                posProp.setValueAtTime(t - 0.3, [comp.width/2, comp.height/2 + 200]); // Start Bottom Center
                posProp.setValueAtTime(t, [endX, endY]);
                posProp.setTemporalEaseAtKey(1, [easeIn, easeIn], [easeOut, easeOut]);
                posProp.setTemporalEaseAtKey(2, [easeIn, easeIn], [easeOut, easeOut]);

                // Scale
                var scaleProp = layer.property("Scale");
                scaleProp.setValueAtTime(t - 0.3, [0, 0]);
                scaleProp.setValueAtTime(t, [100, 100]);
                scaleProp.setTemporalEaseAtKey(1, [easeIn, easeIn], [easeOut, easeOut]);
                scaleProp.setTemporalEaseAtKey(2, [easeIn, easeIn], [easeOut, easeOut]);
            }
            alert("Mosaic Grid Created!\nImages snap into a 3-column grid.");
        }
    }
    app.endUndoGroup();
}