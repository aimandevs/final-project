from PIL import Image

def remove_black_background(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()
    
    newData = []
    for item in datas:
        # Calculate luminance
        luminance = 0.2126 * item[0] + 0.7152 * item[1] + 0.0722 * item[2]
        
        # If it's very dark (close to black), make it transparent
        if luminance < 25:
            # Smooth fade for anti-aliasing
            alpha = int(max(0, (luminance - 5) * 12.75))
            newData.append((item[0], item[1], item[2], alpha))
        else:
            newData.append(item)
            
    img.putdata(newData)
    img.save(output_path, "PNG")
    print("Background removed successfully!")

if __name__ == "__main__":
    input_file = r"c:\Users\AS\Desktop\New folder\AimanPerfume\React Project\public\images\aiman_logo.png"
    output_file = r"c:\Users\AS\Desktop\New folder\AimanPerfume\React Project\public\images\aiman_logo_transparent.png"
    remove_black_background(input_file, output_file)
