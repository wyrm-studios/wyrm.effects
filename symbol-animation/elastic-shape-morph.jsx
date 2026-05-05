// Elastic Shape Morph - wyrm.effects
// Advanced shape interpolation with elastic overshoot
// Transforms geometry smoothly while maintaining volume
// Usage: Select a Shape Layer (e.g., Rectangle) and run

{
    app.beginUndoGroup("Elastic Shape Morph");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var layers = comp.selectedLayers;
        if (layers.length === 0) {
            alert("Select a Shape Layer to morph");
        } else {
            for (var i = 0; i < layers.length; i++) {
                var layer = layers[i];
                if (layer instanceof ShapeLayer) {
                    var contents = layer.property("ADBE Root Vectors Group").property("ADBE Vectors Group");
                    
                    // Add a new Path for morphing
                    var morphPath = contents.addProperty("ADBE Vector Shape - Group");
                    morphPath.name = "Morph Path";
                    
                    var shapeProp = morphPath.property("ADBE Vector Shape");
                    
                    // Set initial shape (Square)
                    var squareVerts = [[-100,-100],[100,-100],[100,100],[-100,100]];
                    var squareIn = [[0,0],[0,0],[0,0],[0,0]];
                    var squareOut = [[0,0],[0,0],[0,0],[0,0]];
                    
                    shapeProp.setValueAtTime(comp.displayStart, {vertices: squareVerts, inTangents: squareIn, outTangents: squareOut, closed: true});
                    
                    // Set final shape (Circle)
                    var circleVerts = [[-100,0],[-70.7,70.7],[0,100],[70.7,70.7],[100,0],[70.7,-70.7],[0,-100],[-70.7,-70.7]];
                    var circleIn = [[0,55.2],[-38.6,38.6],[-55.2,0],[-38.6,-38.6],[0,-55.2],[38.6,-38.6],[55.2,0],[38.6,38.6]];
                    var circleOut = [[0,-55.2],[38.6,-38.6],[55.2,0],[38.6,38.6],[0,55.2],[-38.6,38.6],[-55.2,0],[-38.6,-38.6]];
                    
                    shapeProp.setValueAtTime(comp.displayStart + 1, {vertices: circleVerts, inTangents: circleIn, outTangents: circleOut, closed: true});
                    
                    // Add Elastic Scale Overshoot
                    var scaleProp = layer.property("Transform").property("Scale");
                    scaleProp.setValueAtTime(comp.displayStart, [0, 0]);
                    scaleProp.setValueAtTime(comp.displayStart + 0.4, [115, 115]); // Overshoot
                    scaleProp.setValueAtTime(comp.displayStart + 0.6, [95, 95]);   // Undershoot
                    scaleProp.setValueAtTime(comp.displayStart + 0.8, [100, 100]); // Settle
                    
                    // Add Rotation
                    var rotProp = layer.property("Transform").property("Rotation");
                    rotProp.setValueAtTime(comp.displayStart, -90);
                    rotProp.setValueAtTime(comp.displayStart + 1, 0);
                    
                    // Add Stroke
                    var stroke = contents.addProperty("ADBE Vector Graphic - Stroke");
                    stroke.property("ADBE Vector Stroke Color").setValue([1, 0.6, 0]);
                    stroke.property("ADBE Vector Stroke Width").setValue(8);
                }
            }
            alert("Elastic Shape Morph applied!\nSquare morphs to Circle with bounce");
        }
    }
    app.endUndoGroup();
}