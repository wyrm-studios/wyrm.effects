// Premium Roulette - wyrm.effects
// Creates a perfect circle, images stay upright, smooth ease
// Fixed for AE 2023+
// Usage: Select images and run

{
    app.beginUndoGroup("Premium Roulette");
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) { alert("Open a composition first"); }
    else {
        var layers = comp.selectedLayers;
        if (layers.length < 2) { alert("Select at least 2 images"); }
        else {
            var wheel = comp.layers.addNull();
            wheel.name = "### WHEEL CONTROLLER ###";
            wheel.property("Position").setValue([comp.width/2, comp.height/2]);
            
            var radius = 400;
            var angleStep = 360 / layers.length;
            
            // Define Ease
            var easeIn = new KeyframeEase(0.33, 70);
            var easeOut = new KeyframeEase(0.33, 70);

            for (var i = 0; i < layers.length; i++) {
                var layer = layers[i];
                var angle = (i * angleStep - 90) * (Math.PI / 180);
                var x = comp.width/2 + radius * Math.cos(angle);
                var y = comp.height/2 + radius * Math.sin(angle);
                
                // 1. Parent to Wheel
                layer.parent = wheel;
                
                // 2. Counter-Rotation (Keeps images upright)
                layer.property("Rotation").expression = "thisComp.layer('### WHEEL CONTROLLER ###').transform.rotation * -1";
                
                // 3. Position
                var posProp = layer.property("Position");
                posProp.setValueAtTime(0, [comp.width/2, comp.height/2]); // Start Center
                posProp.setValueAtTime(0.5, [x, y]); // End Circle
                // Ease Position (2D = 2 eases)
                posProp.setTemporalEaseAtKey(1, [easeIn, easeIn], [easeOut, easeOut]);
                posProp.setTemporalEaseAtKey(2, [easeIn, easeIn], [easeOut, easeOut]);

                // 4. Scale (Pop In)
                var scaleProp = layer.property("Scale");
                scaleProp.setValueAtTime(0, [0, 0]);
                scaleProp.setValueAtTime(0.6, [100, 100]);
                // Ease Scale (2D = 2 eases)
                scaleProp.setTemporalEaseAtKey(1, [easeIn, easeIn], [easeOut, easeOut]);
                scaleProp.setTemporalEaseAtKey(2, [easeIn, easeIn], [easeOut, easeOut]);
            }

            // 5. Spin the Wheel
            var rotProp = wheel.property("Rotation");
            rotProp.setValueAtTime(0.2, 0);
            rotProp.setValueAtTime(3.2, 360 * 2); // 2 Full Spins
            // Ease Rotation (1D = 1 ease)
            rotProp.setTemporalEaseAtKey(1, [easeIn], [easeOut]);
            rotProp.setTemporalEaseAtKey(2, [easeIn], [easeOut]);
            
            alert("Premium Roulette Created!\nImages stay upright and spin smoothly.");
        }
    }
    app.endUndoGroup();
}