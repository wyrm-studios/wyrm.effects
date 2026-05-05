// Flow Field Noise Background - wyrm.effects
// Particle-less organic movement using noise + kaleidoscope symmetry
// Creates meditative, evolving abstract patterns
// Usage: Run in empty composition

{
    app.beginUndoGroup("Flow Field Noise Background");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var duration = comp.duration;
        var width = comp.width;
        var height = comp.height;
        
        // Layer 1: Noise source
        var noiseLayer = comp.layers.addSolid([0.5, 0.5, 0.5], "Flow Noise", width, height, 1, duration);
        var noiseEffect = noiseLayer.property("ADBE Effect Parade").addProperty("ADBE Fractal Noise");
        noiseEffect.property("ADBE Fractal Noise Fractal Type").setValue(3); // Dynamic Twist
        noiseEffect.property("ADBE Fractal Noise Noise Type").setValue(1); // Soft Linear
        noiseEffect.property("ADBE Fractal Noise Contrast").setValue(140);
        noiseEffect.property("ADBE Fractal Noise Brightness").setValue(-25);
        noiseEffect.property("ADBE Fractal Noise Transform Scale").setExpression("[100 + Math.sin(time*0.2)*15, 100 + Math.cos(time*0.3)*15]");
        noiseEffect.property("ADBE Fractal Noise Evolution").setExpression("time * 35");
        
        // Layer 2: Kaleidoscope symmetry
        var kaleidaLayer = comp.layers.addSolid([0.2, 0.15, 0.3], "Kaleida Base", width, height, 1, duration);
        var kaleidaEffect = kaleidaLayer.property("ADBE Effect Parade").addProperty("ADBE CC Kaleida");
        kaleidaEffect.property("ADBE CC Kaleida Symmetry").setValue(8);
        kaleidaEffect.property("ADBE CC Kaleida Rotation").setExpression("time * 12");
        kaleidaEffect.property("ADBE CC Kaleida Center").setValue([width/2, height/2]);
        
        // Layer 3: Turbulent flow
        var flowLayer = comp.layers.addSolid([0.4, 0.3, 0.6], "Flow Displace", width, height, 1, duration);
        var flowEffect = flowLayer.property("ADBE Effect Parade").addProperty("ADBE Turbulent Displace");
        flowEffect.property("ADBE Turbulent Displace Amount").setValue(45);
        flowEffect.property("ADBE Turbulent Displace Size").setValue(25);
        flowEffect.property("ADBE Turbulent Displace Evolution").setExpression("time * 50");
        
        flowLayer.property("ADBE Blend Mode").setValue(15); // Overlay
        flowLayer.property("ADBE Opacity").setValue(40);
        
        // Layer 4: Color grading
        var colorLayer = comp.layers.addSolid([0.5, 0.5, 0.5], "Color Grade", width, height, 1, duration);
        var tritone = colorLayer.property("ADBE Effect Parade").addProperty("ADBE Tritone");
        tritone.property("ADBE Tritone Lightest Color").setValue([0.2, 0.4, 0.8]);
        tritone.property("ADBE Tritone Midtones Color").setValue([0.6, 0.2, 0.7]);
        tritone.property("ADBE Tritone Darkest Color").setValue([0.05, 0.05, 0.1]);
        
        colorLayer.property("ADBE Blend Mode").setValue(13); // Screen
        colorLayer.property("ADBE Opacity").setValue(85);
        
        // Layer 5: Glow accumulation
        var glowLayer = comp.layers.addSolid([0, 0, 0], "Flow Glow", width, height, 1, duration);
        var glowEffect = glowLayer.property("ADBE Effect Parade").addProperty("ADBE Glow");
        glowEffect.property("ADBE Glow Threshold").setValue(55);
        glowEffect.property("ADBE Glow Radius").setValue(50);
        glowEffect.property("ADBE Glow Intensity").setValue(1.6);
        glowLayer.property("ADBE Blend Mode").setValue(22); // Add
        glowLayer.property("ADBE Opacity").setValue(65);
        
        alert("Flow Field Noise Background created!\n5 layers with evolving symmetry\nNoise-driven organic movement");
    }
}