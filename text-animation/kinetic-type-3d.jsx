// 3D Kinetic Type - wyrm.effects
{
    app.beginUndoGroup("3D Kinetic Type Setup");
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var layers = comp.selectedLayers;
        if (layers.length === 0) {
            alert("Select text layers for 3D setup");
        } else {
            var camera = comp.layers.addCamera("Main Camera", [comp.width/2, comp.height/2]);
            camera.property("Zoom").setValue(800);
            var zPosition = 0;
            for (var i = 0; i < layers.length; i++) {
                var layer = layers[i];
                layer.threeDLayer = true;
                zPosition = i * -100;
                layer.property("Position").setValue([comp.width/2, comp.height/2, zPosition]);
                var scaleProp = layer.property("Scale");
                scaleProp.setValueAtTime(comp.displayStart, [0, 0, 0]);
                scaleProp.setValueAtTime(comp.displayStart + 0.4 + (i * 0.1), [100, 100, 100]);
            }
            alert("3D Kinetic Type setup complete");
        }
    }
    app.endUndoGroup();
}