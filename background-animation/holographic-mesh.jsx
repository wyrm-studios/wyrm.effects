// Holographic Iridescent Mesh - wyrm.effects
// Animated color-shifting gradient with wave interference
// Creates premium metallic/rainbow surface
// Usage: Run in empty composition

{
    app.beginUndoGroup("Holographic Iridescent Mesh");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var duration = comp.duration;
        var width = comp.width;
        var height = comp.height;
        
        // Layer 1: Base gradient
        var baseGrad = comp.layers.addSolid([0.1, 0.05, 0.15], "Holo Base", width, height, 1, duration);
        var baseGradient = baseGrad.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        baseGradient.property("ADBE Gradient Ramp Start").setValue([0, 0]);
        baseGradient.property("ADBE Gradient Ramp End").setValue([width, height]);
        
        // Layer 2: Channel 1 (Red shift)
        var ch1 = comp.layers.addSolid([1, 0.2, 0.4], "Holo Channel 1", width, height, 1, duration);
        var ch1Grad = ch1.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        ch1Grad.property("ADBE Gradient Ramp Start").setValue([width * 0.3, 0]);
        ch1Grad.property("ADBE Gradient Ramp End").setValue([width * 0.7, height]);
        ch1Grad.property("ADBE Gradient Ramp Start").setExpression("[width/2 + Math.sin(time*0.8)*150, height/2 + Math.cos(time*0.6)*100]");
        
        ch1.property("ADBE Blend Mode").setValue(22); // Add
        ch1.property("ADBE Opacity").setValue(60);
        
        // Layer 3: Channel 2 (Green shift)
        var ch2 = comp.layers.addSolid([0.2, 0.9, 0.5], "Holo Channel 2", width, height, 1, duration);
        var ch2Grad = ch2.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        ch2Grad.property("ADBE Gradient Ramp Start").setValue([0, height * 0.4]);
        ch2Grad.property("ADBE Gradient Ramp End").setValue([width, height * 0.6]);
        ch2Grad.property("ADBE Gradient Ramp Start").setExpression("[width/2 + Math.cos(time*0.7)*120, height/2 + Math.sin(time*0.9)*130]");
        
        ch2.property("ADBE Blend Mode").setValue(22); // Add
        ch2.property("ADBE Opacity").setValue(50);
        
        // Layer 4: Channel 3 (Blue shift)
        var ch3 = comp.layers.addSolid([0.3, 0.4, 1], "Holo Channel 3", width, height, 1, duration);
        var ch3Grad = ch3.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        ch3Grad.property("ADBE Gradient Ramp Start").setValue([width * 0.2, height * 0.2]);
        ch3Grad.property("ADBE Gradient Ramp End").setValue([width * 0.8, height * 0.8]);
        ch3Grad.property("ADBE Gradient Ramp Start").setExpression("[width/2 + Math.sin(time*1.1)*180, height/2 + Math.cos(time*0.5)*160]");
        
        ch3.property("ADBE Blend Mode").setValue(22); // Add
        ch3.property("ADBE Opacity").setValue(55);
        
        // Layer 5: Interference wave overlay
        var waveLayer = comp.layers.addSolid([0.5, 0.5, 0.5], "Wave Interference", width, height, 1, duration);
        var waveNoise = waveLayer.property("ADBE Effect Parade").addProperty("ADBE Fractal Noise");
        waveNoise.property("ADBE Fractal Noise Fractal Type").setValue(2); // Static
        waveNoise.property("ADBE Fractal Noise Noise Type").setValue(1); // Soft Linear
        waveNoise.property("ADBE Fractal Noise Contrast").setValue(200);
        waveNoise.property("ADBE Fractal Noise Brightness").setValue(-100);
        waveNoise.property("ADBE Fractal Noise Transform Offset").setExpression("[time*80, time*60]");
        
        waveLayer.property("ADBE Blend Mode").setValue(14); // Soft Light
        waveLayer.property("ADBE Opacity").setValue(30);
        
        // Layer 6: Chromatic aberration hint
        var abLayer = comp.layers.addSolid([0, 0, 0], "Holo Aberration", width, height, 1, duration);
        var abEffect = abLayer.property("ADBE Effect Parade").addProperty("ADBE Chromatic Aberration");
        abEffect.property("ADBE Chromatic Aberration Red Shift").setExpression("Math.sin(time*2)*8");
        abEffect.property("ADBE Chromatic Aberration Green Shift").setExpression("Math.cos(time*1.8)*6");
        abEffect.property("ADBE Chromatic Aberration Blue Shift").setExpression("Math.sin(time*2.2)*10");
        
        abLayer.property("ADBE Blend Mode").setValue(22); // Add
        abLayer.property("ADBE Opacity").setValue(45);
        
        alert("Holographic Iridescent Mesh created!\n6 layers with wave interference\nPhase-shifted gradients + chromatic shift");
    }
}