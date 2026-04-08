const fs = require('fs');
const path = require('path');
function fix(dir) {
    for (const f of fs.readdirSync(dir)) {
        const p = path.join(dir, f);
        if (fs.statSync(p).isDirectory()) {
            if (!['node_modules', '.git', 'ios', 'android', 'build'].includes(f)) fix(p);
        } else {
            if (['.ts', '.tsx', '.js', '.kt', '.m', '.h'].includes(path.extname(p))) {
                let c = fs.readFileSync(p, 'utf8');
                if (c.includes('\
')) {
                    fs.writeFileSync(p, c.replace(/\
/g, '
'));
                    console.log('Fixed', p);
                }
            }
        }
    }
}
fix(process.cwd());
const manual = [
    'android/app/src/main/java/com/taskapp/AvatarViewManager.kt',
    'android/app/src/main/java/com/taskapp/AvatarPackage.kt',
    'ios/TaskApp/AvatarViewManager.m',
    'ios/TaskApp/AvatarView.h',
    'ios/TaskApp/AvatarView.m'
];
for (const p of manual) {
    let ap = path.join(process.cwd(), p);
    if (fs.existsSync(ap)) {
        let c = fs.readFileSync(ap, 'utf8');
        if (c.includes('\
')) {
            fs.writeFileSync(ap, c.replace(/\
/g, '
'));
            console.log('Fixed', ap);
        }
    }
}
