import qrcode

# 1. Define the web link
url = "https://her-support.netlify.app"
name = "web"
# 2. Configure the QR code settings
qr = qrcode.QRCode(
    version=1,  # Controls size (1 is 21x21, None auto-scales)
    error_correction=qrcode.constants.ERROR_CORRECT_H,  # High error correction
    box_size=10,  # Pixel size of each box
    border=4,  # Thickness of the white border
)

# 3. Add the URL and generate the image
qr.add_data(url)
qr.make(fit=True)

img = qr.make_image(fill_color="black", back_color="white")

# 4. Save the QR code as a PNG file
img.save(f"{name}.png")
print(f"QR code saved as {name}_qr.png")
