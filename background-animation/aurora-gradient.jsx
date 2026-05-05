// Aurora Gradient System - wyrm.effects
// Fluid gradient orbs with slow organic movement and luminosity
// Creates premium northern lights effect
// Usage: Run in empty composition

{
    app.beginUndoGroup("Aurora Gradient System");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var duration = comp.duration;
        var width = comp.width;
        var height = comp.height;
        
        // Layer 1: Deep background
        var bgSolid = comp.layers.addSolid([0.05, 0.02, 0.08], "Deep Background", width, height, 1, duration);
        
        // Layer 2: Primary Aurora Orb 1
        var orb1 = comp.layers.addSolid([0.4, 0.1, 0.6], "Aurora Orb 1", width, height, 1, duration);
        var orb1Gradient = orb1.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        orb1Gradient.property("ADBE Gradient Ramp Start").setValue([width * 0.2, height * 0.3]);
        orb1Gradient.property("ADBE Gradient Ramp End").setValue([width * 0.6, height * 0.7]);
        orb1Gradient.property("ADBE Gradient Ramp Colors").setValue(4); // Purple to Pink to Blue
        
        var orb1Blur = orb1.property("ADBE Effect Parade").addProperty("ADBE Fast Blur");
        orb1Blur.property("ADBE Fast Blur Blurriness").setValue(80);
        orb1.property("ADBE Blend Mode").setValue(22); // Add
        
        // Animate orb1 position
        var orb1Pos = orb1.property("Position");
        orb1Pos.setValueAtTime(0, [width * 0.3, height * 0.4]);
        orb1Pos.setValueAtTime(duration * 0.5, [width * 0.5, height * 0.5]);
        orb1Pos.setValueAtTime(duration, [width * 0.3, height * 0.4]);
        
        // Layer 3: Aurora Orb 2
        var orb2 = comp.layers.addSolid([0.1, 0.3, 0.7], "Aurora Orb 2", width, height, 1, duration);
        var orb2Gradient = orb2.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        orb2Gradient.property("ADBE Gradient Ramp Start").setValue([width * 0.5, height * 0.2]);
        orb2Gradient.property("ADBE Gradient Ramp End").setValue([width * 0.9, height * 0.6]);
        orb2Gradient.property("ADBE Gradient Ramp Colors").setValue(3); // Blue to Cyan
        
        var orb2Blur = orb2.property("ADBE Effect Parade").addProperty("ADBE Fast Blur");
        orb2Blur.property("ADBE Fast Blur Blurriness").setValue(100);
        orb2.property("ADBE Blend Mode").setValue(22); // Add
        
        // Animate orb2 position
        var orb2Pos = orb2.property("Position");
        orb2Pos.setValueAtTime(0, [width * 0.6, height * 0.3]);
        orb2Pos.setValueAtTime(duration * 0.5, [width * 0.4, height * 0.5]);
        orb2Pos.setValueAtTime(duration, [width * 0.6, height * 0.3]);
        
        // Layer 4: Aurora Orb 3 (Gold accent)
        var orb3 = comp.layers.addSolid([0.9, 0.6, 0.2], "Aurora Orb 3", width, height, 1, duration);
        var orb3Gradient = orb3.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        orb3Gradient.property("ADBE Gradient Ramp Start").setValue([width * 0.1, height * 0.6]);
        orb3Gradient.property("ADBE Gradient Ramp End").setValue([width * 0.4, height * 0.9]);
        
        var orb3Blur = orb3.property("ADBE Effect Parade").addProperty("ADBE Fast Blur");
        orb3Blur.property("ADBE Fast Blur Blurriness").setValue(120);
        orb3.property("ADBE Blend Mode").setValue(13); // Screen
        orb3.property("ADBE Opacity").setValue(40);
        
        // Animate orb3 position
        var orb3Pos = orb3.property("Position");
        orb3Pos.setValueAtTime(0, [width * 0.2, height * 0.7]);
        orb3Pos.setValueAtTime(duration, [width * 0.7, height * 0.8]);
        
        // Layer 5: Fractal Noise for organic texture
        var noiseLayer = comp.layers.addSolid([0.5, 0.5, 0.5], "Aurora Noise", width, height, 1, duration);
        var noiseEffect = noiseLayer.property("ADBE Effect Parade").addProperty("ADBE Fractal Noise");
        noiseEffect.property("ADBE Fractal Noise Fractal Type").setValue(3); // Dynamic Twist
        noiseEffect.property("ADBE Fractal Noise Noise Type").setValue(1); // Soft Linear
        noiseEffect.property("ADBE Fractal Noise Contrast").setValue(120);
        noiseEffect.property("ADBE Fractal Noise Brightness").setValue(-20);
        noiseEffect.property("ADBE Fractal Noise Evolution").setExpression("time * 40");
        
        noiseLayer.property("ADBE Blend Mode").setValue(15); // Overlay
        noiseLayer.property("ADBE Opacity").setValue(25);
        
        // Layer 6: Glow enhancement
        var glowAdjustment = comp.layers.addSolid([0, 0, 0], "Glow Enhancement", width, height, 1, duration);
        var glowEffect = glowAdjustment.property("ADBE Effect Parade").addProperty("ADBE Glow");
        glowEffect.property("ADBE Glow Threshold").setValue(40);
        glowEffect.property("ADBE Glow Radius").setValue(50);
        glowEffect.property("ADBE Glow Intensity").setValue(1.5);
        glowAdjustment.property("ADBE Blend Mode").setValue(22); // Add
        glowAdjustment.property("ADBE Opacity").setValue(60);
        
        // Layer 7: Grain overlay for premium feel
        var grainLayer = comp.layers.addSolid([0.5, 0.5, 0.5], "Film Grain", width, height, 1, duration);
        var grainEffect = grainLayer.property("ADBE Effect Parade").addProperty("ADBE Fractal Noise");
        grainEffect.property("ADBE Fractal Noise Fractal Type").setValue(0); // Basic
        grainEffect.property("ADBE Fractal Noise Noise Type").setValue(2); // Block
        grainEffect.property("ADBE Fractal Noise Contrast").setValue(200);
        grainEffect.property("ADBE Fractal Noise Brightness").setValue(-100);
        grainEffect.property("ADBE Fractal Noise Evolution").setExpression("time * 200");
        
        grainLayer.property("ADBE Blend Mode").setValue(14); // Soft Light
        grainLayer.property("ADBE Opacity").setValue(8);
        
        alert("Aurora Gradient System created!\n7 layers with organic movement\nDuration: " + duration.toFixed(1) + "s");
    }
}