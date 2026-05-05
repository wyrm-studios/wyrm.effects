// Animated Gradient Arcs - wyrm.effects
// Curved gradient reveals with soft edge feathering
// Creates premium circular/arc backgrounds (like your screenshot)
// Usage: Run in empty composition

{
    app.beginUndoGroup("Animated Gradient Arcs");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var duration = comp.duration;
        var width = comp.width;
        var height = comp.height;
        
        // Layer 1: Deep purple background
        var bgSolid = comp.layers.addSolid([0.18, 0.08, 0.28], "Deep Purple", width, height, 1, duration);
        
        // Layer 2: Main gradient arc
        var arcShape = comp.layers.addShape();
        arcShape.name = "Main Gradient Arc";
        var arcGroup = arcShape.property("ADBE Root Vectors Group").property("ADBE Vectors Group").addProperty("ADBE Vector Group");
        arcGroup.name = "Arc Shape";
        
        // Add ellipse
        var ellipse = arcGroup.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
        ellipse.property("ADBE Vector Ellipse Size").setValue([800, 800]);
        ellipse.property("ADBE Vector Position").setValue([width/2, height/2 + 200]);
        
        // Add stroke with gradient
        var stroke = arcGroup.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        stroke.property("ADBE Vector Stroke Width").setValue(120);
        stroke.property("ADBE Vector Stroke Color").setValue([0.6, 0.2, 0.8]); // Purple
        
        // Add trim paths for animation
        var trimPaths = arcGroup.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
        trimPaths.property("ADBE Vector Trim Start").setValueAtTime(0, 0);
        trimPaths.property("ADBE Vector Trim Start").setValueAtTime(2, 100);
        trimPaths.property("ADBE Vector Trim End").setValueAtTime(0, 0);
        trimPaths.property("ADBE Vector Trim End").setValueAtTime(2.5, 100);
        trimPaths.property("ADBE Vector Trim Offset").setExpression("time * 30");
        
        arcShape.property("ADBE Opacity").setValue(70);
        
        // Layer 3: Secondary arc (cyan/blue)
        var arcShape2 = comp.layers.addShape();
        arcShape2.name = "Secondary Arc";
        var arcGroup2 = arcShape2.property("ADBE Root Vectors Group").property("ADBE Vectors Group").addProperty("ADBE Vector Group");
        
        var ellipse2 = arcGroup2.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
        ellipse2.property("ADBE Vector Ellipse Size").setValue([900, 900]);
        ellipse2.property("ADBE Vector Position").setValue([width/2, height/2 + 250]);
        
        var stroke2 = arcGroup2.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        stroke2.property("ADBE Vector Stroke Width").setValue(80);
        stroke2.property("ADBE Vector Stroke Color").setValue([0.2, 0.6, 0.9]); // Cyan
        
        var trimPaths2 = arcGroup2.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
        trimPaths2.property("ADBE Vector Trim Start").setValueAtTime(0.5, 0);
        trimPaths2.property("ADBE Vector Trim Start").setValueAtTime(3, 100);
        trimPaths2.property("ADBE Vector Trim End").setValueAtTime(1, 0);
        trimPaths2.property("ADBE Vector Trim End").setValueAtTime(3.5, 100);
        trimPaths2.property("ADBE Vector Trim Offset").setExpression("time * -25");
        
        arcShape2.property("ADBE Opacity").setValue(50);
        arcShape2.property("ADBE Blend Mode").setValue(22); // Add
        
        // Layer 4: Glow enhancement
        var glowLayer = comp.layers.addSolid([0, 0, 0], "Arc Glow", width, height, 1, duration);
        var glowEffect = glowLayer.property("ADBE Effect Parade").addProperty("ADBE Glow");
        glowEffect.property("ADBE Glow Threshold").setValue(50);
        glowEffect.property("ADBE Glow Radius").setValue(80);
        glowEffect.property("ADBE Glow Intensity").setValue(2);
        glowLayer.property("ADBE Blend Mode").setValue(22); // Add
        glowLayer.property("ADBE Opacity").setValue(65);
        
        // Layer 5: Gradient overlay
        var gradientOverlay = comp.layers.addSolid([0.3, 0.15, 0.45], "Gradient Overlay", width, height, 1, duration);
        var gradientEffect = gradientOverlay.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        gradientEffect.property("ADBE Gradient Ramp Start").setValue([0, 0]);
        gradientEffect.property("ADBE Gradient Ramp End").setValue([width, height]);
        gradientEffect.property("ADBE Gradient Ramp Colors").setValue(4); // Purple to Pink gradient
        
        gradientOverlay.property("ADBE Blend Mode").setValue(15); // Overlay
        gradientOverlay.property("ADBE Opacity").setValue(40);
        
        // Layer 6: Soft blur
        var blurLayer = comp.layers.addSolid([0, 0, 0], "Arc Blur", width, height, 1, duration);
        var blurEffect = blurLayer.property("ADBE Effect Parade").addProperty("ADBE Fast Blur");
        blurEffect.property("ADBE Fast Blur Blurriness").setValue(25);
        blurLayer.property("ADBE Blend Mode").setValue(13); // Screen
        blurLayer.property("ADBE Opacity").setValue(50);
        
        // Layer 7: Subtle noise texture
        var noiseLayer = comp.layers.addSolid([0.5, 0.5, 0.5], "Arc Texture", width, height, 1, duration);
        var noiseEffect = noiseLayer.property("ADBE Effect Parade").addProperty("ADBE Fractal Noise");
        noiseEffect.property("ADBE Fractal Noise Contrast").setValue(100);
        noiseEffect.property("ADBE Fractal Noise Brightness").setValue(-80);
        noiseEffect.property("ADBE Fractal Noise Evolution").setExpression("time * 15");
        
        noiseLayer.property("ADBE Blend Mode").setValue(14); // Soft Light
        noiseLayer.property("ADBE Opacity").setValue(12);
        
        alert("Animated Gradient Arcs created!\n7 layers with curved reveals\nTrim Paths animation + glow\nPremium circular design");
    }
}