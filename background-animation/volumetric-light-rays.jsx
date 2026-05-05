// Volumetric Light Rays (2D Simulation) - wyrm.effects
// God rays using mask animation, radial blur, and glow stacking
// Creates cinematic light shafts without 3D layers
// Usage: Run in empty composition

{
    app.beginUndoGroup("Volumetric Light Rays");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first");
    } else {
        var duration = comp.duration;
        var width = comp.width;
        var height = comp.height;
        
        // Layer 1: Dark base
        var bgSolid = comp.layers.addSolid([0.05, 0.05, 0.08], "Dark Base", width, height, 1, duration);
        
        // Layer 2: Ray base
        var rayBase = comp.layers.addSolid([1, 1, 1], "Ray Base", width, height, 1, duration);
        
        // Create elliptical mask for ray shape
        var mask = rayBase.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        mask.property("ADBE Mask Shape").setValue([{vertices:[[0,-400],[400,0],[0,400],[-400,0]],inTangents:[[0,0],[0,0],[0,0],[0,0]],outTangents:[[0,0],[0,0],[0,0],[0,0]],closed:true}]);
        mask.property("ADBE Mask Feather").setValue([150, 150]);
        mask.property("ADBE Mask Opacity").setValueAtTime(0, 0);
        mask.property("ADBE Mask Opacity").setValueAtTime(1, 100);
        
        // Animate mask scale
        var maskScale = mask.property("ADBE Mask Expansion");
        maskScale.setValueAtTime(0, -200);
        maskScale.setValueAtTime(duration, 300);
        
        // Add CC Radial Fast Blur for ray spread
        var radialBlur = rayBase.property("ADBE Effect Parade").addProperty("ADBE CC Radial Fast Blur");
        radialBlur.property("ADBE CC Radial Fast Blur Blurriness").setValue(60);
        radialBlur.property("ADBE CC Radial Fast Blur Type").setValue(2); // Zoom
        
        // Add Glow stack
        var glow1 = rayBase.property("ADBE Effect Parade").addProperty("ADBE Glow");
        glow1.property("ADBE Glow Threshold").setValue(80);
        glow1.property("ADBE Glow Radius").setValue(40);
        glow1.property("ADBE Glow Intensity").setValue(2);
        
        var glow2 = rayBase.property("ADBE Effect Parade").addProperty("ADBE Glow");
        glow2.property("ADBE Glow Threshold").setValue(60);
        glow2.property("ADBE Glow Radius").setValue(80);
        glow2.property("ADBE Glow Intensity").setValue(1.5);
        
        rayBase.property("ADBE Blend Mode").setValue(22); // Add
        rayBase.property("ADBE Opacity").setValue(75);
        
        // Layer 3: Atmospheric haze
        var haze = comp.layers.addSolid([0.3, 0.25, 0.4], "Atmospheric Haze", width, height, 1, duration);
        var hazeGradient = haze.property("ADBE Effect Parade").addProperty("ADBE Gradient Ramp");
        hazeGradient.property("ADBE Gradient Ramp Start").setValue([0, 0]);
        hazeGradient.property("ADBE Gradient Ramp End").setValue([width, height]);
        haze.property("ADBE Blend Mode").setValue(15); // Overlay
        haze.property("ADBE Opacity").setValue(25);
        
        // Layer 4: Light sweep animation
        var sweepLayer = comp.layers.addSolid([0.8, 0.7, 1], "Light Sweep", width, height, 1, duration);
        var sweepEffect = sweepLayer.property("ADBE Effect Parade").addProperty("ADBE CC Light Sweep");
        sweepEffect.property("ADBE CC Light Sweep Center").setValue([width/2, height/2]);
        sweepEffect.property("ADBE CC Light Sweep Direction").setExpression("[Math.cos(time*0.5)*width, Math.sin(time*0.5)*height]");
        sweepEffect.property("ADBE CC Light Sweep Width").setValue(40);
        sweepEffect.property("ADBE CC Light Sweep Sweep Intensity").setValue(1.8);
        
        sweepLayer.property("ADBE Blend Mode").setValue(22); // Add
        sweepLayer.property("ADBE Opacity").setValue(50);
        
        alert("Volumetric Light Rays created!\n4 layers with cinematic shafts\nMask expansion + radial blur + glow stack");
    }
}