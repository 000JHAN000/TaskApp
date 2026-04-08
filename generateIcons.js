const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const SOURCE_ICON = "C:\\Users\\anaco\\Downloads\\lista-de-verificacion.png";

const ANDROID_SIZES = {
    'mipmap-mdpi': 48,
    'mipmap-hdpi': 72,
    'mipmap-xhdpi': 96,
    'mipmap-xxhdpi': 144,
    'mipmap-xxxhdpi': 192,
};

async function generateAndroidIcons() {
    const baseAndroidResPath = path.join(__dirname, 'android', 'app', 'src', 'main', 'res');

    for (const [folder, size] of Object.entries(ANDROID_SIZES)) {
        const dirPath = path.join(baseAndroidResPath, folder);
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
        }

        await sharp(SOURCE_ICON)
            .resize(size, size)
            .toFile(path.join(dirPath, 'ic_launcher.png'));

        await sharp(SOURCE_ICON)
            .resize(size, size)
            .toFile(path.join(dirPath, 'ic_launcher_round.png'));

        console.log(`Generated Android ${folder} icons`);
    }
}

async function generateIOSIcons() {
    const iosAppIconPath = path.join(__dirname, 'ios', 'TaskApp', 'Images.xcassets', 'AppIcon.appiconset');
    const contentsJsonPath = path.join(iosAppIconPath, 'Contents.json');

    if (!fs.existsSync(contentsJsonPath)) {
        console.warn(`iOS Contents.json not found at ${contentsJsonPath}`);
        return;
    }

    const contentsJson = JSON.parse(fs.readFileSync(contentsJsonPath, 'utf8'));

    const generatedFiles = new Set();

    for (const image of contentsJson.images) {
        if (!image.size || !image.scale) continue;

        const sizeParts = image.size.split('x');
        const scale = parseInt(image.scale.replace('x', ''));
        const width = parseFloat(sizeParts[0]) * scale;
        const height = parseFloat(sizeParts[1]) * scale;

        // Default naming convention since original image file names might vary but the required file must exist
        let idealFilename = `Icon-${image.size}-${image.scale}.png`;

        // We update the filename in contents.json to our generated filename
        image.filename = idealFilename;

        if (!generatedFiles.has(idealFilename)) {
            await sharp(SOURCE_ICON)
                .resize(Math.round(width), Math.round(width))
                .toFile(path.join(iosAppIconPath, idealFilename));
            generatedFiles.add(idealFilename);
        }
    }

    fs.writeFileSync(contentsJsonPath, JSON.stringify(contentsJson, null, 2));
    console.log('Generated iOS icons and updated Contents.json');
}

async function main() {
    try {
        await generateAndroidIcons();
        await generateIOSIcons();
        console.log('Icons generated successfully!');
    } catch (error) {
        console.error('Error generating icons:', error);
    }
}

main();
