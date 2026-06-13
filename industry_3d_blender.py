import bpy
import bmesh
import math
import random
import os

# =================================================================
# CONFIGURATION & SCENE SETUP
# =================================================================

def clean_scene():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    # Remove unused data
    for block in bpy.data.meshes: bpy.data.meshes.remove(block)
    for block in bpy.data.materials: bpy.data.materials.remove(block)
    for block in bpy.data.lights: bpy.data.lights.remove(block)

def setup_render_engine():
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    # Use GPU if available
    try:
        # Mac users should use METAL
        bpy.context.preferences.addons['cycles'].preferences.compute_device_type = 'METAL'
        bpy.context.preferences.addons['cycles'].preferences.get_devices()
        scene.cycles.device = 'GPU'
    except:
        scene.cycles.device = 'CPU'
    
    scene.cycles.samples = 128
    scene.cycles.use_denoising = True
    scene.render.resolution_x = 1920
    scene.render.resolution_y = 1080
    scene.render.film_transparent = False

# =================================================================
# MATERIAL FACTORY
# =================================================================

def create_pbr_material(name, color=(0.5, 0.5, 0.5, 1), metallic=0.0, roughness=0.5, transmission=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    
    # Clear default nodes
    for node in nodes: nodes.remove(node)
    
    output = nodes.new('ShaderNodeOutputMaterial')
    principled = nodes.new('ShaderNodeBsdfPrincipled')
    
    principled.inputs['Base Color'].default_value = color
    principled.inputs['Metallic'].default_value = metallic
    principled.inputs['Roughness'].default_value = roughness
    
    # Handle Transmission for glass/acrylic
    if transmission > 0:
        principled.inputs['Transmission Weight'].default_value = transmission
        principled.inputs['IOR'].default_value = 1.45
        mat.blend_method = 'HASHED' # For viewport visibility
    
    mat.node_tree.links.new(principled.outputs['BSDF'], output.inputs['Surface'])
    return mat

# =================================================================
# GEOMETRY GENERATORS
# =================================================================

def create_ceiling_structure(width, length, height):
    # Main roof trusses
    for y in range(int(-length/2), int(length/2), 8):
        bpy.ops.mesh.primitive_cube_add(location=(0, y, height))
        truss = bpy.context.object
        truss.scale = (width/2, 0.2, 0.4)
        truss.data.materials.append(bpy.data.materials.get("White_Metal"))

    # Longitudinal support beams
    for x in [-width/2 + 2, 0, width/2 - 2]:
        bpy.ops.mesh.primitive_cube_add(location=(x, 0, height - 0.2))
        beam = bpy.context.object
        beam.scale = (0.2, length/2, 0.2)
        beam.data.materials.append(bpy.data.materials.get("White_Metal"))
        
    # Overhead Crane (Yellow)
    bpy.ops.mesh.primitive_cube_add(location=(0, 5, height - 1.5))
    crane_beam = bpy.context.object
    crane_beam.scale = (width/2 - 1, 0.4, 0.6)
    crane_beam.data.materials.append(bpy.data.materials.get("Safety_Yellow"))

def create_assembly_station(location):
    # Main machine body (Light Grey)
    bpy.ops.mesh.primitive_cube_add(location=(location[0], location[1], 1.5))
    base = bpy.context.object
    base.scale = (1.5, 2.5, 1.5)
    bpy.ops.object.modifier_add(type='BEVEL')
    base.modifiers["Bevel"].width = 0.05
    base.data.materials.append(bpy.data.materials.get("Light_Grey_Metal"))
    
    # Accent panels (Yellow or Blue)
    accent_mat = "Factory_Blue" if random.random() > 0.5 else "Safety_Yellow"
    bpy.ops.mesh.primitive_cube_add(location=(location[0] + 1.55, location[1], 1.5))
    panel = bpy.context.object
    panel.scale = (0.1, 1.5, 1.0)
    bpy.ops.object.modifier_add(type='BEVEL')
    panel.modifiers["Bevel"].width = 0.02
    panel.data.materials.append(bpy.data.materials.get(accent_mat))

    # Safety Cage (Aluminum frame + Glass)
    # Frame
    bpy.ops.mesh.primitive_cube_add(location=(location[0] - 2.5, location[1], 1.5))
    cage_frame = bpy.context.object
    cage_frame.scale = (1.0, 2.0, 1.5)
    bpy.ops.object.modifier_add(type='WIREFRAME')
    cage_frame.modifiers["Wireframe"].thickness = 0.05
    cage_frame.data.materials.append(bpy.data.materials.get("Aluminum"))
    
    # Glass inner
    bpy.ops.mesh.primitive_cube_add(location=(location[0] - 2.5, location[1], 1.5))
    cage_glass = bpy.context.object
    cage_glass.scale = (0.98, 1.98, 1.48)
    cage_glass.data.materials.append(bpy.data.materials.get("Acrylic_Glass"))
    
    # Control terminal
    bpy.ops.mesh.primitive_cube_add(location=(location[0] + 1.8, location[1] - 1.0, 1.2))
    terminal = bpy.context.object
    terminal.scale = (0.3, 0.4, 0.05)
    terminal.rotation_euler[1] = 0.5
    terminal.data.materials.append(bpy.data.materials.get("Dark_Metal"))

def create_motor(location, rotation):
    bpy.ops.object.empty_add(type='PLAIN_AXES', location=location, rotation=rotation)
    parent = bpy.context.object
    
    bpy.ops.mesh.primitive_cylinder_add(radius=0.15, depth=0.4)
    body = bpy.context.object
    body.parent = parent
    body.data.materials.append(bpy.data.materials.get("Factory_Blue"))
    
    for i in range(-3, 4):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.16, depth=0.02, location=(0, 0, i*0.05))
        fin = bpy.context.object
        fin.parent = parent
        fin.data.materials.append(bpy.data.materials.get("Dark_Metal"))
        
    bpy.ops.mesh.primitive_cylinder_add(radius=0.04, depth=0.7, location=(0, 0, 0.1))
    shaft = bpy.context.object
    shaft.parent = parent
    shaft.data.materials.append(bpy.data.materials.get("Aluminum"))

def create_worker(location, rotation_z):
    bpy.ops.object.empty_add(type='PLAIN_AXES', location=location, rotation=(0, 0, rotation_z))
    parent = bpy.context.object
    
    for x_offset in [-0.15, 0.15]:
        bpy.ops.mesh.primitive_cylinder_add(radius=0.08, depth=0.9, location=(x_offset, 0, 0.45))
        leg = bpy.context.object
        leg.parent = parent
        leg.data.materials.append(bpy.data.materials.get("Jeans_Blue"))
        
    bpy.ops.mesh.primitive_cube_add(location=(0, 0, 1.25))
    torso = bpy.context.object
    torso.scale = (0.25, 0.15, 0.35)
    torso.parent = parent
    torso.data.materials.append(bpy.data.materials.get("Safety_Orange"))
    
    bpy.ops.mesh.primitive_cube_add(location=(0, 0, 1.25))
    stripe = bpy.context.object
    stripe.scale = (0.26, 0.16, 0.05)
    stripe.parent = parent
    stripe.data.materials.append(bpy.data.materials.get("White_Metal")) 
    
    for x_offset in [-0.3, 0.3]:
        bpy.ops.mesh.primitive_cylinder_add(radius=0.06, depth=0.7, location=(x_offset, 0, 1.25))
        arm = bpy.context.object
        arm.rotation_euler = (0, 0.2 if x_offset < 0 else -0.2, 0)
        arm.parent = parent
        arm.data.materials.append(bpy.data.materials.get("Safety_Orange"))
        
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.12, location=(0, 0, 1.75))
    head = bpy.context.object
    head.parent = parent
    head.data.materials.append(bpy.data.materials.get("Skin_Tone"))
    
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.13, location=(0, 0, 1.78))
    hat = bpy.context.object
    hat.scale = (1, 1, 0.8)
    hat.parent = parent
    hat.data.materials.append(bpy.data.materials.get("Hard_Hat_Yellow"))

def create_conveyor_line(start_y, end_y, x_pos):
    length = end_y - start_y
    mid_y = (start_y + end_y) / 2
    
    # Conveyor body
    bpy.ops.mesh.primitive_cube_add(location=(x_pos, mid_y, 0.8))
    belt = bpy.context.object
    belt.scale = (0.6, length/2, 0.05)
    belt.data.materials.append(bpy.data.materials.get("Dark_Metal"))
    
    # Legs
    for y in range(int(start_y), int(end_y), 4):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.05, depth=0.8, location=(x_pos, y, 0.4))
        leg = bpy.context.object
        leg.data.materials.append(bpy.data.materials.get("Aluminum"))
        
        # Add a motor attached to the conveyor every 8 units
        if y % 8 == 0:
            create_motor((x_pos + 0.6, y, 0.8), (0, 1.57, 0))

# =================================================================
# MAIN GENERATION
# =================================================================

def generate_improved_scene():
    clean_scene()
    setup_render_engine()
    
    # 1. Materials (Bright, clean industrial look)
    create_pbr_material("Glossy_Concrete", color=(0.7, 0.7, 0.72, 1), roughness=0.15) # Very reflective floor
    create_pbr_material("White_Wall", color=(0.9, 0.9, 0.9, 1), roughness=0.6)
    create_pbr_material("White_Metal", color=(0.85, 0.85, 0.85, 1), metallic=0.5, roughness=0.3)
    create_pbr_material("Light_Grey_Metal", color=(0.6, 0.6, 0.6, 1), metallic=0.7, roughness=0.4)
    create_pbr_material("Dark_Metal", color=(0.2, 0.2, 0.2, 1), metallic=0.9, roughness=0.2)
    create_pbr_material("Aluminum", color=(0.8, 0.8, 0.8, 1), metallic=1.0, roughness=0.3)
    create_pbr_material("Safety_Yellow", color=(1.0, 0.7, 0.0, 1), metallic=0.2, roughness=0.3)
    create_pbr_material("Factory_Blue", color=(0.05, 0.2, 0.6, 1), metallic=0.3, roughness=0.3)
    create_pbr_material("Acrylic_Glass", color=(0.9, 0.95, 1.0, 1), roughness=0.05, transmission=0.9)
    
    # Human Materials
    create_pbr_material("Jeans_Blue", color=(0.1, 0.2, 0.4, 1), roughness=0.8)
    create_pbr_material("Safety_Orange", color=(1.0, 0.3, 0.0, 1), roughness=0.6)
    create_pbr_material("Skin_Tone", color=(0.8, 0.6, 0.5, 1), roughness=0.5)
    create_pbr_material("Hard_Hat_Yellow", color=(1.0, 0.8, 0.0, 1), roughness=0.2)

    room_width = 40
    room_length = 60
    room_height = 12

    # 2. Architecture
    # Floor
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0))
    floor = bpy.context.object
    floor.scale = (room_width/2, room_length/2, 1)
    floor.data.materials.append(bpy.data.materials.get("Glossy_Concrete"))

    # Floor markings (Yellow lines)
    for x_line in [-12, -4, 4, 12]:
        bpy.ops.mesh.primitive_plane_add(size=1, location=(x_line, 0, 0.01))
        line = bpy.context.object
        line.scale = (0.1, room_length/2, 1)
        line.data.materials.append(bpy.data.materials.get("Safety_Yellow"))

    # FIX WORLD LIGHTING (Remove lingering fog, add bright ambient light)
    world = bpy.context.scene.world
    if world:
        world.use_nodes = True
        world.node_tree.nodes.clear()
        bg = world.node_tree.nodes.new('ShaderNodeBackground')
        bg.inputs[0].default_value = (0.9, 0.95, 1.0, 1) # Slight cool tint
        bg.inputs[1].default_value = 1.0
        out = world.node_tree.nodes.new('ShaderNodeOutputWorld')
        world.node_tree.links.new(bg.outputs[0], out.inputs[0])

    # Walls
    for side in [(0, -room_length/2, room_height/2, 0, room_width/2), 
                 (0, room_length/2, room_height/2, 0, room_width/2), 
                 (-room_width/2, 0, room_height/2, 1.57, room_length/2), 
                 (room_width/2, 0, room_height/2, 1.57, room_length/2)]:
        bpy.ops.mesh.primitive_plane_add(size=1, location=(side[0], side[1], side[2]))
        wall = bpy.context.object
        wall.scale = (side[4], room_height/2, 1)
        wall.rotation_euler[0] = 1.57
        wall.rotation_euler[2] = side[3]
        wall.data.materials.append(bpy.data.materials.get("White_Wall"))

    # Ceiling & Crane
    create_ceiling_structure(room_width, room_length, room_height)

    # Piping/Conduits running along walls and ceiling
    for i in range(5):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.1, depth=room_length, location=(-room_width/2 + 1 + i*0.3, 0, room_height - 2))
        pipe = bpy.context.object
        pipe.rotation_euler[0] = 1.57
        pipe.data.materials.append(bpy.data.materials.get("Aluminum"))

    # 3. Machinery lines
    # Create two main assembly lines
    for line_x in [-8, 8]:
        create_conveyor_line(-20, 20, line_x)
        
        # Add stations along the line
        for y_pos in range(-15, 20, 8):
            create_assembly_station((line_x + 2, y_pos))
            
            # Add a worker at some stations
            if random.random() > 0.3:
                create_worker((line_x + 4, y_pos - 1, 0), 1.57 if line_x < 0 else -1.57)

    # 4. Bright, even lighting (Factory High Bays)
    for x in [-12, -4, 4, 12]:
        for y in range(-25, 26, 10):
            bpy.ops.object.light_add(type='AREA', location=(x, y, room_height - 1))
            light = bpy.context.object
            light.data.energy = 800  # Very bright
            light.data.size = 1.5
            light.data.color = (0.95, 0.98, 1.0) # Clean cool white
            
            # Light housing
            bpy.ops.mesh.primitive_cylinder_add(radius=0.4, depth=0.3, location=(x, y, room_height - 0.8))
            housing = bpy.context.object
            housing.data.materials.append(bpy.data.materials.get("Aluminum"))

    # 5. Camera & Composition (Wide, deep perspective like the reference photo)
    bpy.ops.object.camera_add(location=(15, -28, 4), rotation=(1.57, 0, 0.5))
    cam = bpy.context.object
    cam.data.lens = 18 # Very wide angle to capture the massive scale
    bpy.context.scene.camera = cam

def export_to_glb(filepath):
    if bpy.ops.object.mode_set.poll():
        bpy.ops.object.mode_set(mode='OBJECT')
    bpy.ops.object.select_all(action='SELECT')
    
    # Note: Glass transmission might need special setup in your final engine to look right
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format='GLB',
        use_selection=False,
        export_apply=True
    )
    print(f"Scene exported to: {filepath}")

if __name__ == "__main__":
    generate_improved_scene()
    
    # Define export path (Directly to your Next.js public folder)
    export_path = "/Users/navaneethakrishnan/Elicius/elicits_website/public/factory_industrial_installation.glb"
    export_to_glb(export_path)
    
    print("Bright, realistic assembly line factory scene generated and exported.")