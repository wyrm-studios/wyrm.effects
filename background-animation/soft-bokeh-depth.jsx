// Soft Bokeh Depth Field - wyrm.effects
// Defocused light orbs with parallax and depth blur simulation
// Creates premium camera defocus background
// Usage: Run in empty composition

{
    app.beginUndoGroup("Soft Bokeh Depth Field");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var duration = comp.duration;
        var width = comp.width;
        var height = comp.height;
        
        // Layer 1: Dark base
        var bgSolid = comp.layers.addSolid([0.08, 0.06, 0.12], "Bokeh Base", width, height, 1, duration);
        
        // Create 5 bokeh orbs with different depths
        var orbCount = 5;
        for (var i = 0; i < orbCount; i++) {
            var orbLayer = comp.layers.addShape();
            orbLayer.name = "Bokeh Orb " + (i + 1);
            
            var orbGroup = orbLayer.property("ADBE Root Vectors Group").property("ADBE Vectors Group").addProperty("ADBE Vector Group");
            var ellipse = orbGroup.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
            
            // Random-ish position based on index
            var xPos = width * (0.2 + (i * 0.15));
            var yPos = height * (0.3 + Math.sin(i * 1.5) * 0.3);
            var size = 150 + (i * 40);
            
            ellipse.property("ADBE Vector Ellipse Size").setValue([size, size]);
            ellipse.property("ADBE Vector Position").setValue([xPos, yPos]);
            
            // Gradient fill for soft edge
            var fill = orbGroup.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
            fill.property("ADBE Vector Fill Color").setValue([0.8, 0.4, 0.9]);
            
            // CC Sphere + Fast Blur for realistic bokeh
            var sphereEffect = orbLayer.property("ADBE Effect Parade").addProperty("ADBE CC Sphere");
            sphereEffect.property("ADBE CC Sphere Radius").setValue(size * 0.8);
            sphereEffect.property("ADBE CC Sphere Light Intensity").setValue(0);
            sphereEffect.property("ADBE CC Sphere Light Color").setValue([0, 0, 0]);
            
            var blurEffect = orbLayer.property("ADBE Effect Parade").addProperty("ADBE Fast Blur");
            blurEffect.property("ADBE Fast Blur Blurriness").setValue(30 + (i * 15));
            
            // Parallax expression based on depth index
            var depthFactor = 1 + (i * 0.4);
            var posProp = orbLayer.property("Position");
            posProp.setExpression("freq = 0.3 + " + i + "*0.1; amp = " + depthFactor + "*25;\nbase = " + [xPos, yPos] + ";\n[base[0] + Math.sin(time*freq)*amp, base[1] + Math.cos(time*freq*0.8)*amp]");
            
            // Opacity breathing
            var opProp = orbLayer.property("ADBE Opacity");
            opProp.setExpression("baseOp = " + (60 - i*8) + ";\npulse = Math.sin(time*0.5 + " + i + ")*15;\nbaseOp + pulse");
            
            orbLayer.property("ADBE Blend Mode").setValue(22); // Add
        }
        
        // Layer: Atmospheric glow
        var glowLayer = comp.layers.addSolid([0, 0, 0], "Bokeh Glow", width, height, 1, duration);
        var glowEffect = glowLayer.property("ADBE Effect Parade").addProperty("ADBE Glow");
        glowEffect.property("ADBE Glow Threshold").setValue(60);
        glowEffect.property("ADBE Glow Radius").setValue(70);
        glowEffect.property("ADBE Glow Intensity").setValue(1.4);
        glowLayer.property("ADBE Blend Mode").setValue(22); // Add
        glowLayer.property("ADBE Opacity").setValue(55);
        
        alert("Soft Bokeh Depth Field created!\n6 layers with defocused orbs\nParallax expressions + depth blur simulation");
    }
}