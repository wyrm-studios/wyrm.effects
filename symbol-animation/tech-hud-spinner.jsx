// Tech HUD Spinner - wyrm.effects
// Kinetic geometry with dashed lines, oscillating trim paths, and rotation
// Perfect for loading screens, tech interfaces, and sci-fi elements
// Usage: Run in empty composition (creates shapes automatically)

{
    app.beginUndoGroup("Tech HUD Spinner");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var centerX = comp.width / 2;
        var centerY = comp.height / 2;
        
        // Ring 1: Outer dashed circle
        var ring1 = comp.layers.addShape();
        ring1.name = "Outer Ring";
        var group1 = ring1.property("ADBE Root Vectors Group").property("ADBE Vectors Group").addProperty("ADBE Vector Group");
        
        var ellipse1 = group1.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
        ellipse1.property("ADBE Vector Ellipse Size").setValue([400, 400]);
        
        var stroke1 = group1.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        stroke1.property("ADBE Vector Stroke Color").setValue([0, 1, 0.8]); // Cyan
        stroke1.property("ADBE Vector Stroke Width").setValue(4);
        stroke1.property("ADBE Vector Stroke Dashes").addProperty("ADBE Vector Stroke Dash").setValue(20);
        stroke1.property("ADBE Vector Stroke Dashes").addProperty("ADBE Vector Stroke Gap").setValue(10);
        stroke1.property("ADBE Vector Stroke Dashes").addProperty("ADBE Vector Stroke Offset").setExpression("time * 200");
        
        var trim1 = group1.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
        trim1.property("ADBE Vector Trim End").setExpression("50 + Math.sin(time * 2) * 20");
        
        ring1.property("Transform").property("Rotation").setExpression("time * 30");
        
        // Ring 2: Inner oscillating arc
        var ring2 = comp.layers.addShape();
        ring2.name = "Inner Arc";
        var group2 = ring2.property("ADBE Root Vectors Group").property("ADBE Vectors Group").addProperty("ADBE Vector Group");
        
        var ellipse2 = group2.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
        ellipse2.property("ADBE Vector Ellipse Size").setValue([280, 280]);
        
        var stroke2 = group2.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        stroke2.property("ADBE Vector Stroke Color").setValue([1, 0.2, 0.5]); // Pink
        stroke2.property("ADBE Vector Stroke Width").setValue(8);
        
        var trim2 = group2.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
        trim2.property("ADBE Vector Trim End").setExpression("30 + Math.sin(time * 4) * 30");
        trim2.property("ADBE Vector Trim Offset").setExpression("time * -100");
        
        ring2.property("Transform").property("Rotation").setExpression("time * -60");
        
        // Center Pulse
        var center = comp.layers.addShape();
        center.name = "Center Core";
        var group3 = center.property("ADBE Root Vectors Group").property("ADBE Vectors Group").addProperty("ADBE Vector Group");
        
        var ellipse3 = group3.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
        ellipse3.property("ADBE Vector Ellipse Size").setValue([60, 60]);
        
        var fill3 = group3.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
        fill3.property("ADBE Vector Fill Color").setValue([1, 1, 1]);
        
        center.property("Transform").property("Scale").setExpression("[100 + Math.sin(time * 5) * 15, 100 + Math.sin(time * 5) * 15]");
        
        alert("Tech HUD Spinner created!\n3 layers with dashed lines and oscillating trim paths");
    }
}