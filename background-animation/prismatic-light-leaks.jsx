// Prismatic Light Leaks - wyrm.effects
// Cinematic light burst overlays with animated intensity
// Premium film-style light leaks
// Usage: Run in empty composition

{
    app.beginUndoGroup("Prismatic Light Leaks");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var duration = comp.duration;
        var width = comp.width;
        var height = comp.height;
        
        // Layer 1: Dark background
        var bgSolid = comp.layers.addSolid([0.05, 0.05, 0.08], "Dark Background", width, height, 1, duration);
        
        // Layer 2: Primary light leak 1
        var leak1 = comp.layers.addSolid([1, 0.3, 0.6], "Light Leak 1", width, height, 1, duration);
        var leak1Gradient = leak1.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        leak1Gradient.property("ADBE Gradient Ramp Start").setValue([width * 0.5, height * 0.5]);
        leak1Gradient.property("ADBE Gradient Ramp End").setValue([width, 0]);
        leak1Gradient.property("ADBE Gradient Ramp Colors").setValue(3); // Pink to Orange
        
        var leak1Blur = leak1.property("ADBE Effect Parade").addProperty("ADBE Fast Blur");
        leak1Blur.property("ADBE Fast Blur Blurriness").setValue(100);
        leak1.property("ADBE Blend Mode").setValue(22); // Add
        
        // Animate leak1 opacity
        var leak1Opacity = leak1.property("Opacity");
        leak1Opacity.setValueAtTime(0, 0);
        leak1Opacity.setValueAtTime(1, 40);
        leak1Opacity.setValueAtTime(2, 0);
        leak1Opacity.setValueAtTime(4, 30);
        leak1Opacity.setValueAtTime(5, 0);
        leak1Opacity.setValueAtTime(7, 50);
        leak1Opacity.setValueAtTime(8, 0);
        
        // Animate leak1 position
        var leak1Pos = leak1.property("Position");
        leak1Pos.setValueAtTime(0, [width * 0.6, height * 0.4]);
        leak1Pos.setValueAtTime(duration, [width * 0.4, height * 0.6]);
        
        // Layer 3: Light leak 2 (cyan/blue)
        var leak2 = comp.layers.addSolid([0.3, 0.8, 1], "Light Leak 2", width, height, 1, duration);
        var leak2Gradient = leak2.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        leak2Gradient.property("ADBE Gradient Ramp Start").setValue([0, height * 0.5]);
        leak2Gradient.property("ADBE Gradient Ramp End").setValue([width * 0.5, height]);
        
        var leak2Blur = leak2.property("ADBE Effect Parade").addProperty("ADBE Fast Blur");
        leak2Blur.property("ADBE Fast Blur Blurriness").setValue(120);
        leak2.property("ADBE Blend Mode").setValue(13); // Screen
        
        var leak2Opacity = leak2.property("Opacity");
        leak2Opacity.setValueAtTime(0, 0);
        leak2Opacity.setValueAtTime(1.5, 0);
        leak2Opacity.setValueAtTime(2.5, 35);
        leak2Opacity.setValueAtTime(3.5, 0);
        leak2Opacity.setValueAtTime(6, 0);
        leak2Opacity.setValueAtTime(7, 45);
        leak2Opacity.setValueAtTime(8, 0);
        
        var leak2Pos = leak2.property("Position");
        leak2Pos.setValueAtTime(0, [width * 0.3, height * 0.7]);
        leak2Pos.setValueAtTime(duration, [width * 0.7, height * 0.3]);
        
        // Layer 4: Light leak 3 (warm gold)
        var leak3 = comp.layers.addSolid([1, 0.7, 0.2], "Light Leak 3", width, height, 1, duration);
        var leak3Gradient = leak3.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        leak3Gradient.property("ADBE Gradient Ramp Start").setValue([width, height * 0.3]);
        leak3Gradient.property("ADBE Gradient Ramp End").setValue([width * 0.5, height * 0.7]);
        
        var leak3Blur = leak3.property("ADBE Effect Parade").addProperty("ADBE Fast Blur");
        leak3Blur.property("ADBE Fast Blur Blurriness").setValue(90);
        leak3.property("ADBE Blend Mode").setValue(22); // Add
        
        var leak3Opacity = leak3.property("Opacity");
        leak3Opacity.setValueAtTime(0, 0);
        leak3Opacity.setValueAtTime(3, 0);
        leak3Opacity.setValueAtTime(4, 30);
        leak3Opacity.setValueAtTime(5, 0);
        leak3Opacity.setValueAtTime(duration, 0);
        
        // Layer 5: Lens flare enhancement
        var flareLayer = comp.layers.addSolid([0, 0, 0], "Lens Flare", width, height, 1, duration);
        var flareEffect = flareLayer.property("ADBE Effect Parade").addProperty("ADBE Lens Flare");
        flareEffect.property("ADBE Lens Flare Flare Center").setValue([width * 0.7, height * 0.3]);
        flareEffect.property("ADBE Lens Flare Flare Brightness").setValueAtTime(0, 0);
        flareEffect.property("ADBE Lens Flare Flare Brightness").setValueAtTime(2, 35);
        flareEffect.property("ADBE Lens Flare Flare Brightness").setValueAtTime(3, 0);
        flareEffect.property("ADBE Lens Flare Flare Brightness").setValueAtTime(6, 25);
        flareEffect.property("ADBE Lens Flare Flare Brightness").setValueAtTime(7, 0);
        flareEffect.property("ADBE Lens Flare Lens Type").setValue(2); // 50-300mm Zoom
        
        flareLayer.property("ADBE Blend Mode").setValue(22); // Add
        flareLayer.property("ADBE Opacity").setValue(60);
        
        // Layer 6: Glow accumulation
        var glowLayer = comp.layers.addSolid([0, 0, 0], "Prismatic Glow", width, height, 1, duration);
        var glowEffect = glowLayer.property("ADBE Effect Parade").addProperty("ADBE Glow");
        glowEffect.property("ADBE Glow Threshold").setValue(30);
        glowEffect.property("ADBE Glow Radius").setValue(60);
        glowEffect.property("ADBE Glow Intensity").setValue(1.8);
        glowLayer.property("ADBE Blend Mode").setValue(22); // Add
        glowLayer.property("ADBE Opacity").setValue(70);
        
        alert("Prismatic Light Leaks created!\n6 layers with cinematic bursts\nTimed opacity animations for film feel");
    }
}