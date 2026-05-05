// Mesh Warp Background - wyrm.effects
// Organic liquid-like gradient movement using CC Mesh Warp
// Creates flowing, breathing background
// Usage: Run in empty composition

{
    app.beginUndoGroup("Mesh Warp Background");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var duration = comp.duration;
        var width = comp.width;
        var height = comp.height;
        
        // Layer 1: Base gradient
        var baseGradient = comp.layers.addSolid([0.1, 0.05, 0.15], "Base Gradient", width, height, 1, duration);
        var gradientEffect = baseGradient.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        gradientEffect.property("ADBE Gradient Ramp Start").setValue([0, 0]);
        gradientEffect.property("ADBE Gradient Ramp End").setValue([width, height]);
        gradientEffect.property("ADBE Gradient Ramp Colors").setValue(4);
        
        // Layer 2: Mesh warp layer 1
        var meshLayer1 = comp.layers.addSolid([0.6, 0.2, 0.5], "Mesh Warp 1", width, height, 1, duration);
        var meshGradient1 = meshLayer1.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        meshGradient1.property("ADBE Gradient Ramp Start").setValue([width * 0.3, 0]);
        meshGradient1.property("ADBE Gradient Ramp End").setValue([width * 0.7, height]);
        
        var meshWarp1 = meshLayer1.property("ADBE Effect Parade").addProperty("ADBE Mesh Warp");
        meshWarp1.property("ADBE Mesh Warp Rows").setValue(10);
        meshWarp1.property("ADBE Mesh Warp Cols").setValue(10);
        
        // Animate mesh warp with expression
        meshWarp1.property("ADBE Mesh Warp Points").setExpression("freq = 0.5; amp = 60;\nt = time * freq;\nfor(i=0; i<numKeys; i++) {\n  x = key(i).position[0];\n  y = key(i).position[1];\n  offsetX = Math.sin(t + x/width*Math.PI*4)*amp;\n  offsetY = Math.cos(t + y/height*Math.PI*4)*amp;\n  [x+offsetX, y+offsetY]\n}");
        
        meshLayer1.property("ADBE Blend Mode").setValue(13); // Screen
        meshLayer1.property("ADBE Opacity").setValue(70);
        
        var blur1 = meshLayer1.property("ADBE Effect Parade").addProperty("ADBE Fast Blur");
        blur1.property("ADBE Fast Blur Blurriness").setValue(40);
        
        // Layer 3: Mesh warp layer 2 (different color)
        var meshLayer2 = comp.layers.addSolid([0.2, 0.4, 0.7], "Mesh Warp 2", width, height, 1, duration);
        var meshGradient2 = meshLayer2.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        meshGradient2.property("ADBE Gradient Ramp Start").setValue([0, height * 0.3]);
        meshGradient2.property("ADBE Gradient Ramp End").setValue([width, height * 0.7]);
        
        var meshWarp2 = meshLayer2.property("ADBE Effect Parade").addProperty("ADBE Mesh Warp");
        meshWarp2.property("ADBE Mesh Warp Rows").setValue(8);
        meshWarp2.property("ADBE Mesh Warp Cols").setValue(8);
        
        meshWarp2.property("ADBE Mesh Warp Points").setExpression("freq = 0.3; amp = 50;\nt = time * freq + 100;\nfor(i=0; i<numKeys; i++) {\n  x = key(i).position[0];\n  y = key(i).position[1];\n  offsetX = Math.cos(t + x/width*Math.PI*3)*amp;\n  offsetY = Math.sin(t + y/height*Math.PI*3)*amp;\n  [x+offsetX, y+offsetY]\n}");
        
        meshLayer2.property("ADBE Blend Mode").setValue(22); // Add
        meshLayer2.property("ADBE Opacity").setValue(50);
        
        var blur2 = meshLayer2.property("ADBE Effect Parade").addProperty("ADBE Fast Blur");
        blur2.property("ADBE Fast Blur Blurriness").setValue(60);
        
        // Layer 4: Turbulent displacement for extra flow
        var turbLayer = comp.layers.addSolid([0.5, 0.3, 0.6], "Turbulent Flow", width, height, 1, duration);
        var turbEffect = turbLayer.property("ADBE Effect Parade").addProperty("ADBE Turbulent Displace");
        turbEffect.property("ADBE Turbulent Displace Amount").setValue(40);
        turbEffect.property("ADBE Turbulent Displace Size").setValue(30);
        turbEffect.property("ADBE Turbulent Displace Evolution").setExpression("time * 60");
        
        turbLayer.property("ADBE Blend Mode").setValue(15); // Overlay
        turbLayer.property("ADBE Opacity").setValue(35);
        
        // Layer 5: Glow
        var glowLayer = comp.layers.addSolid([0, 0, 0], "Mesh Glow", width, height, 1, duration);
        var glowEffect = glowLayer.property("ADBE Effect Parade").addProperty("ADBE Glow");
        glowEffect.property("ADBE Glow Threshold").setValue(50);
        glowEffect.property("ADBE Glow Radius").setValue(40);
        glowEffect.property("ADBE Glow Intensity").setValue(1.2);
        glowLayer.property("ADBE Blend Mode").setValue(22); // Add
        glowLayer.property("ADBE Opacity").setValue(50);
        
        alert("Mesh Warp Background created!\n5 layers with organic liquid movement\nExpressions drive continuous animation");
    }
}