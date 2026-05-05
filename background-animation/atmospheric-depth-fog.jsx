// Atmospheric Depth Fog - wyrm.effects
// Multi-plane gradient fog system creating cinematic perspective
// Simulates 3D depth without cameras
// Usage: Run in empty composition

{
    app.beginUndoGroup("Atmospheric Depth Fog");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var duration = comp.duration;
        var width = comp.width;
        var height = comp.height;
        
        // Layer 1: Deep background
        var bgSolid = comp.layers.addSolid([0.08, 0.06, 0.12], "Deep Space", width, height, 1, duration);
        
        // Layer 2: Far fog plane (subtle)
        var fogFar = comp.layers.addSolid([0.3, 0.25, 0.4], "Fog Far", width, height, 1, duration);
        var fogFarGradient = fogFar.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        fogFarGradient.property("ADBE Gradient Ramp Start").setValue([0, 0]);
        fogFarGradient.property("ADBE Gradient Ramp End").setValue([0, height]);
        fogFarGradient.property("ADBE Gradient RampColors").setValue(2);
        
        var fogFarBlur = fogFar.property("ADBE Effect Parade").addProperty("ADBE Fast Blur");
        fogFarBlur.property("ADBE Fast Blur Blurriness").setValue(150);
        fogFar.property("ADBE Opacity").setValue(30);
        
        // Animate fog far
        var fogFarPos = fogFar.property("Position");
        fogFarPos.setValueAtTime(0, [width/2, height/2]);
        fogFarPos.setValueAtTime(duration, [width/2 + 50, height/2 - 30]);
        
        // Layer 3: Mid fog plane
        var fogMid = comp.layers.addSolid([0.4, 0.35, 0.5], "Fog Mid", width, height, 1, duration);
        var fogMidGradient = fogMid.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        fogMidGradient.property("ADBE Gradient Ramp Start").setValue([width * 0.2, 0]);
        fogMidGradient.property("ADBE Gradient Ramp End").setValue([width * 0.8, height]);
        
        var fogMidBlur = fogMid.property("ADBE Effect Parade").addProperty("ADBE Fast Blur");
        fogMidBlur.property("ADBE Fast Blur Blurriness").setValue(100);
        fogMid.property("ADBE Opacity").setValue(40);
        
        var fogMidPos = fogMid.property("Position");
        fogMidPos.setValueAtTime(0, [width/2 - 30, height/2]);
        fogMidPos.setValueAtTime(duration, [width/2 + 30, height/2 + 20]);
        
        // Layer 4: Near fog plane (dense)
        var fogNear = comp.layers.addSolid([0.5, 0.45, 0.6], "Fog Near", width, height, 1, duration);
        var fogNearGradient = fogNear.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        fogNearGradient.property("ADBE Gradient Ramp Start").setValue([width * 0.3, height * 0.2]);
        fogNearGradient.property("ADBE Gradient Ramp End").setValue([width * 0.7, height * 0.8]);
        
        var fogNearBlur = fogNear.property("ADBE Effect Parade").addProperty("ADBE Fast Blur");
        fogNearBlur.property("ADBE Fast Blur Blurriness").setValue(80);
        fogNear.property("ADBE Opacity").setValue(50);
        
        var fogNearPos = fogNear.property("Position");
        fogNearPos.setValueAtTime(0, [width/2, height/2 + 40]);
        fogNearPos.setValueAtTime(duration, [width/2 - 40, height/2 - 20]);
        
        // Layer 5: Fractal noise for fog texture
        var fogNoise = comp.layers.addSolid([0.5, 0.5, 0.5], "Fog Texture", width, height, 1, duration);
        var noiseEffect = fogNoise.property("ADBE Effect Parade").addProperty("ADBE Fractal Noise");
        noiseEffect.property("ADBE Fractal Noise Fractal Type").setValue(1); // Dynamic
        noiseEffect.property("ADBE Fractal Noise Noise Type").setValue(1); // Soft Linear
        noiseEffect.property("ADBE Fractal Noise Contrast").setValue(80);
        noiseEffect.property("ADBE Fractal Noise Brightness").setValue(-40);
        noiseEffect.property("ADBE Fractal Noise Evolution").setExpression("time * 25");
        
        fogNoise.property("ADBE Blend Mode").setValue(15); // Overlay
        fogNoise.property("ADBE Opacity").setValue(35);
        
        // Layer 6: CC Sphere for 3D depth simulation
        var sphereLayer = comp.layers.addSolid([0.45, 0.4, 0.55], "Depth Sphere", width, height, 1, duration);
        var sphereGradient = sphereLayer.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        sphereGradient.property("ADBE Gradient Ramp Start").setValue([width * 0.4, height * 0.3]);
        sphereGradient.property("ADBE Gradient Ramp End").setValue([width * 0.6, height * 0.7]);
        
        var sphereEffect = sphereLayer.property("ADBE Effect Parade").addProperty("ADBE CC Sphere");
        sphereEffect.property("ADBE CC Sphere Radius").setValue(300);
        sphereEffect.property("ADBE CC Sphere Rotation").setExpression("time * 8");
        
        sphereLayer.property("ADBE Blend Mode").setValue(13); // Screen
        sphereLayer.property("ADBE Opacity").setValue(45);
        
        // Layer 7: Atmospheric glow
        var atmosGlow = comp.layers.addSolid([0, 0, 0], "Atmospheric Glow", width, height, 1, duration);
        var glowEffect = atmosGlow.property("ADBE Effect Parade").addProperty("ADBE Glow");
        glowEffect.property("ADBE Glow Threshold").setValue(45);
        glowEffect.property("ADBE Glow Radius").setValue(70);
        glowEffect.property("ADBE Glow Intensity").setValue(1.3);
        atmosGlow.property("ADBE Blend Mode").setValue(22); // Add
        atmosGlow.property("ADBE Opacity").setValue(60);
        
        alert("Atmospheric Depth Fog created!\n7 layers simulating 3D perspective\nMulti-plane parallax movement");
    }
}