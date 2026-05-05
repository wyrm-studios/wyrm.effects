// Geometric Kaleidoscope Flow - wyrm.effects
// Symmetrical evolving patterns using CC Kaleida + noise displacement
// Creates meditative, premium abstract motion
// Usage: Run in empty composition

{
    app.beginUndoGroup("Geometric Kaleidoscope Flow");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var duration = comp.duration;
        var width = comp.width;
        var height = comp.height;
        
        // Layer 1: Noise source
        var noiseLayer = comp.layers.addSolid([0.5, 0.5, 0.5], "Kaleida Noise", width, height, 1, duration);
        var noiseEffect = noiseLayer.property("ADBE Effect Parade").addProperty("ADBE Fractal Noise");
        noiseEffect.property("ADBE Fractal Noise Fractal Type").setValue(1); // Dynamic
        noiseEffect.property("ADBE Fractal Noise Noise Type").setValue(1); // Soft Linear
        noiseEffect.property("ADBE Fractal Noise Contrast").setValue(160);
        noiseEffect.property("ADBE Fractal Noise Brightness").setValue(-30);
        noiseEffect.property("ADBE Fractal Noise Evolution").setExpression("time * 28");
        
        // Layer 2: Kaleidoscope symmetry
        var kaleidaLayer = comp.layers.addSolid([0.2, 0.15, 0.3], "Kaleida Symmetry", width, height, 1, duration);
        var kaleidaEffect = kaleidaLayer.property("ADBE Effect Parade").addProperty("ADBE CC Kaleida");
        kaleidaEffect.property("ADBE CC Kaleida Symmetry").setValue(12);
        kaleidaEffect.property("ADBE CC Kaleida Rotation").setExpression("time * 15");
        kaleidaEffect.property("ADBE CC Kaleida Center").setValue([width/2, height/2]);
        
        // Layer 3: Displacement flow
        var dispLayer = comp.layers.addSolid([0.4, 0.3, 0.6], "Kaleida Displace", width, height, 1, duration);
        var dispEffect = dispLayer.property("ADBE Effect Parade").addProperty("ADBE Displacement Map");
        dispEffect.property("ADBE Displacement Map Layer").setValue(kaleidaLayer);
        dispEffect.property("ADBE Displacement Map Use For").setValue(2); // Luminance
        dispEffect.property("ADBE Displacement Map Horizontal").setValue(3);
        dispEffect.property("ADBE Displacement Map Vertical").setValue(3);
        dispEffect.property("ADBE Displacement Map Max Horizontal").setValue(35);
        dispEffect.property("ADBE Displacement Map Max Vertical").setValue(35);
        
        dispLayer.property("ADBE Blend Mode").setValue(15); // Overlay
        dispLayer.property("ADBE Opacity").setValue(50);
        
        // Layer 4: Color shift
        var colorLayer = comp.layers.addSolid([0.5, 0.5, 0.5], "Kaleida Color", width, height, 1, duration);
        var hueEffect = colorLayer.property("ADBE Effect Parade").addProperty("ADBE Hue/Saturation");
        hueEffect.property("ADBE Hue/Saturation Channel Hue").setExpression("time * 40");
        hueEffect.property("ADBE Hue/Saturation Channel Master Saturation").setValue(120);
        
        colorLayer.property("ADBE Blend Mode").setValue(13); // Screen
        colorLayer.property("ADBE Opacity").setValue(75);
        
        // Layer 5: Glow stack
        var glow1 = comp.layers.addSolid([0, 0, 0], "Kaleida Glow 1", width, height, 1, duration);
        var glow1Effect = glow1.property("ADBE Effect Parade").addProperty("ADBE Glow");
        glow1Effect.property("ADBE Glow Threshold").setValue(50);
        glow1Effect.property("ADBE Glow Radius").setValue(45);
        glow1Effect.property("ADBE Glow Intensity").setValue(1.8);
        glow1.property("ADBE Blend Mode").setValue(22); // Add
        glow1.property("ADBE Opacity").setValue(70);
        
        var glow2 = comp.layers.addSolid([0, 0, 0], "Kaleida Glow 2", width, height, 1, duration);
        var glow2Effect = glow2.property("ADBE Effect Parade").addProperty("ADBE Glow");
        glow2Effect.property("ADBE Glow Threshold").setValue(70);
        glow2Effect.property("ADBE Glow Radius").setValue(80);
        glow2Effect.property("ADBE Glow Intensity").setValue(1.2);
        glow2.property("ADBE Blend Mode").setValue(22); // Add
        glow2.property("ADBE Opacity").setValue(50);
        
        alert("Geometric Kaleidoscope Flow created!\n6 layers with 12-fold symmetry\nNoise-driven displacement + color shift");
    }
}