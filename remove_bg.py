from PIL import Image

def remove_white_bg(img_path, out_path):
    img = Image.open(img_path).convert("RGBA")
    width, height = img.size
    
    new_data = []
    for y in range(height):
        for x in range(width):
            r, g, b, a = img.getpixel((x, y))
            
            # Grayscale lightness
            lightness = (r + g + b) / 3.0
            
            if lightness > 245:
                # Pure white -> completely transparent
                new_data.append((255, 255, 255, 0))
            elif lightness > 180:
                # Anti-aliasing edges smooth transition
                # Map 180->255 to alpha 255->0
                alpha = int(255 - ((lightness - 180) * (255.0 / 65.0)))
                new_data.append((r, g, b, alpha))
            else:
                new_data.append((r, g, b, 255))
                
    img.putdata(new_data)
    img.save(out_path, "PNG")

if __name__ == "__main__":
    remove_white_bg(
        "d:/bvijayakumar/NilaNexus/vetri_portfolio/public/vetri_logo.png",
        "d:/bvijayakumar/NilaNexus/vetri_portfolio/public/vetri_logo_transparent.png"
    )
