// Fluid Morph Typography - wyrm.effects
{
    app.beginUndoGroup("Fluid Morph Typography");
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var layers = comp.selectedLayers;
        if (layers.length === 0) {
            alert("Select text layers to morph");
        } else {
            for (var i = 0; i < layers.length; i++) {
                var layer = layers[i];
                if (layer instanceof TextLayer) {
                    var textProp = layer.property("Source Text");
                    var originalText = textProp.value;
                    textProp.setValueAtTime(comp.displayStart, originalText);
                    textProp.setValueAtTime(comp.displayStart + 0.5, originalText);
                    var scaleProp = layer.property("Scale");
                    scaleProp.setValueAtTime(comp.displayStart, [0, 0]);
                    scaleProp.setValueAtTime(comp.displayStart + 0.3, [110, 110]);
                    scaleProp.setValueAtTime(comp.displayStart + 0.5, [100, 100]);
                    var opacityProp = layer.property("Opacity");
                    opacityProp.setValueAtTime(comp.displayStart, 0);
                    opacityProp.setValueAtTime(comp.displayStart + 0.2, 100);
                }
            }
            alert("Fluid morph applied to " + layers.length + " layers");
        }
    }
    app.endUndoGroup();
}